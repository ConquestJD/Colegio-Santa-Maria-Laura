import { animate, group, query, sequence, style, transition, trigger } from '@angular/animations';
import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { filter, Subscription } from 'rxjs';

const ROUTE_TRANSITION_TOTAL_MS = 1000;
const ROUTE_TRANSITION_HALF_MS = ROUTE_TRANSITION_TOTAL_MS / 2;
const ROUTE_LOGO_FADE_IN_MS = 120;
const ROUTE_LOGO_FADE_OUT_MS = 180;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        style({ position: 'relative' }),
        query(
          ':enter, :leave',
          [
            style({
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%'
            })
          ],
          { optional: true }
        ),
        query(':enter', style({ opacity: 0, transform: 'translateY(-16px)', zIndex: 2 }), {
          optional: true
        }),
        query(':leave', style({ opacity: 1, transform: 'translateY(0)', zIndex: 1 }), { optional: true }),
        query('.route-transition-logo', style({ opacity: 0 }), { optional: true }),
        sequence([
          // 1) Logo aparece inmediatamente + desaparece la vista actual
          group([
            query(
              '.route-transition-logo',
              animate(`${ROUTE_LOGO_FADE_IN_MS}ms ease-out`, style({ opacity: 1 })),
              { optional: true }
            ),
            query(':leave', animate(`${ROUTE_TRANSITION_HALF_MS}ms ease`, style({ opacity: 0 })), {
              optional: true
            })
          ]),
          // 2) Aparece la vista nueva desde arriba + el logo se va al final (para que se vea más tiempo)
          group([
            query(
              ':enter',
              animate(
                `${ROUTE_TRANSITION_HALF_MS}ms ease`,
                style({ opacity: 1, transform: 'translateY(0)' })
              ),
              { optional: true }
            ),
            query(
              '.route-transition-logo',
              animate(
                `${ROUTE_LOGO_FADE_OUT_MS}ms ease-in`,
                style({ opacity: 0 })
              ),
              { optional: true }
            )
          ])
        ])
      ])
    ])
  ]
})
export class App implements OnInit, OnDestroy {
  isAtTop = signal(true);
  isRouteTransitioning = signal(false);
  private scrollContainer?: HTMLElement;
  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.bindScrollContainer();
    this.updateScrollState();

    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.bindScrollContainer();
        this.scrollToTop();
        this.updateScrollState();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    this.unbindScrollContainer();
  }

  @HostListener('window:scroll')
  @HostListener('document:scroll')
  onScroll(): void {
    this.updateScrollState();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.bindScrollContainer();
    this.updateScrollState();
  }

  private bindScrollContainer(): void {
    if (typeof document === 'undefined') return;
    const nextContainer = this.resolveScrollContainer();
    if (nextContainer === this.scrollContainer) return;
    this.unbindScrollContainer();
    this.scrollContainer = nextContainer ?? undefined;
    if (this.scrollContainer) {
      this.scrollContainer.addEventListener('scroll', this.onContainerScroll, { passive: true });
    }
  }

  private unbindScrollContainer(): void {
    if (this.scrollContainer) {
      this.scrollContainer.removeEventListener('scroll', this.onContainerScroll);
      this.scrollContainer = undefined;
    }
  }

  private updateScrollState(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const scrollTop = this.scrollContainer?.scrollTop ?? this.getDocumentScrollTop();
    this.isAtTop.set(scrollTop <= 0);
  }

  routeAnimationKey(outlet: RouterOutlet): string {
    // Cualquier cambio de url debe disparar animación (incluye query/fragment).
    // Si `outlet` aún no está activado (primera carga), igual devolvemos la url actual.
    return this.router.url ?? '';
  }

  onRouteAnimationStart(): void {
    this.isRouteTransitioning.set(true);
  }

  onRouteAnimationDone(): void {
    this.isRouteTransitioning.set(false);
  }

  private scrollToTop(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    // Preferimos el contenedor scrollable si existe; si no, el documento/ventana.
    const container = this.resolveScrollContainer();
    if (container && container !== (document.scrollingElement as unknown as HTMLElement)) {
      container.scrollTop = 0;
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  private getDocumentScrollTop(): number {
    if (typeof window === 'undefined' || typeof document === 'undefined') return 0;
    return (
      document.scrollingElement?.scrollTop ??
      window.scrollY ??
      document.documentElement.scrollTop ??
      document.body.scrollTop ??
      0
    );
  }

  private resolveScrollContainer(): HTMLElement | null {
    const candidates = [
      document.scrollingElement as HTMLElement | null,
      document.documentElement,
      document.body,
      document.querySelector('main.main-content') as HTMLElement | null
    ].filter(Boolean) as HTMLElement[];

    return candidates.find((element) => element.scrollHeight > element.clientHeight) ?? null;
  }

  private onContainerScroll = (): void => {
    this.updateScrollState();
  };
}
