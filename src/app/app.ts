import { animate, group, query, sequence, style, transition, trigger } from '@angular/animations';
import { Component, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { SeoData, SeoService } from './shared/seo/seo.service';
import { filter, Subscription } from 'rxjs';

const ROUTE_TRANSITION_TOTAL_MS = 800;
const ROUTE_TRANSITION_HALF_MS = 200;
const ROUTE_LOGO_FADE_IN_MS = 400;
const ROUTE_LOGO_FADE_OUT_MS = 150;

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
              animate('400ms ease-out', style({ opacity: 1 })),
              { optional: true }
            ),
            query(':leave', animate('200ms ease', style({ opacity: 0 })), {
              optional: true
            })
          ]),
          // 2) Aparece la vista nueva desde arriba + el logo se va al final (para que se vea más tiempo)
          group([
            query(
              ':enter',
              animate(
                '200ms ease',
                style({ opacity: 1, transform: 'translateY(0)' })
              ),
              { optional: true }
            ),
            query(
              '.route-transition-logo',
              animate(
                '150ms ease-in',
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

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.bindScrollContainer();
    this.updateScrollState();
    this.applySeo();

    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.bindScrollContainer();
        this.scrollToTop();
        this.updateScrollState();
        this.applySeo();
      });
  }

  /** Reads the deepest activated route's `seo` data and applies it. */
  private applySeo(): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const seo = route.snapshot.data?.['seo'] as SeoData | undefined;
    // Routes with their own dynamic SEO (e.g. blog/:id) won't define static data.
    if (seo) {
      this.seo.update(seo);
    }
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
