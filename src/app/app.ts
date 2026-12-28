import { animate, group, query, sequence, style, transition, trigger } from '@angular/animations';
import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  NavigationStart,
  Router,
  RouterOutlet,
  Scroll,
} from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { SeoData, SeoService } from './shared/seo/seo.service';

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
export class App implements OnInit {
  readonly isAtTop = signal(true);
  readonly isRouteTransitioning = signal(false);

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly transitionHost = viewChild.required<ElementRef<HTMLElement>>('transitionHost');

  /** Altura a la que hay que volver cuando termine la animación (solo con Atrás/Adelante). */
  private pendingScrollTop: number | null = null;
  private isHistoryNavigation = false;

  ngOnInit(): void {
    this.applySeo();

    this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.onNavigationStart(event);
      } else if (event instanceof NavigationEnd) {
        this.applySeo();
        // En la primera carga manda el navegador: recarga (F5) o enlace con #ancla.
        if (event.id > 1 && !this.isHistoryNavigation) this.scrollTo(0);
      } else if (event instanceof Scroll && this.isHistoryNavigation) {
        this.restoreScroll(event.position?.[1] ?? 0);
      }
    });

    if (this.isBrowser) this.trackScroll();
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

  routeAnimationKey(): string {
    // Cualquier cambio de url debe disparar animación (incluye query/fragment).
    return this.router.url;
  }

  onRouteAnimationStart(): void {
    this.isRouteTransitioning.set(true);
  }

  onRouteAnimationDone(): void {
    this.isRouteTransitioning.set(false);
    if (this.pendingScrollTop === null) return;
    this.transitionHost().nativeElement.style.minHeight = '';
    this.scrollTo(this.pendingScrollTop);
    this.pendingScrollTop = null;
  }

  private onNavigationStart(event: NavigationStart): void {
    this.isHistoryNavigation = event.navigationTrigger === 'popstate';
    this.pendingScrollTop = null;
    // Dentro de la web el scroll lo restauramos nosotros, porque durante la animación
    // la página aún no tiene su altura y el navegador se quedaría corto.
    if (this.isBrowser && event.id > 1) history.scrollRestoration = 'manual';
  }

  private restoreScroll(top: number): void {
    if (this.isRouteTransitioning()) {
      // Las páginas están en position: absolute mientras dura la animación: se reserva
      // altura para poder colocarse ya en su sitio y que no se vea ningún salto.
      this.transitionHost().nativeElement.style.minHeight = `${top + window.innerHeight}px`;
      this.pendingScrollTop = top;
    }
    this.scrollTo(top);
  }

  private scrollTo(top: number): void {
    if (this.isBrowser) window.scrollTo({ top, behavior: 'instant' });
  }

  private trackScroll(): void {
    const onScroll = () => this.isAtTop.set(window.scrollY <= 0);
    // Al salir o recargar, que el navegador vuelva a recordar la posición.
    const onPageHide = () => (history.scrollRestoration = 'auto');
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', onPageHide);
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', onPageHide);
    });
  }
}
