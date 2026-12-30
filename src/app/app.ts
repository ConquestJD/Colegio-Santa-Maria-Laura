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
import { AvisoEstadisticas } from './shared/estadisticas/aviso-estadisticas';
import { Estadisticas } from './shared/estadisticas/estadisticas';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { SeoData, SeoService } from './shared/seo/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, AvisoEstadisticas],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  readonly isAtTop = signal(true);
  /** Dirección de la página sin #ancla, para el enlace que salta al contenido. */
  readonly ruta = signal('/');
  readonly estadisticas = inject(Estadisticas);
  private readonly contenido = viewChild.required<ElementRef<HTMLElement>>('contenido');

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private isHistoryNavigation = false;

  ngOnInit(): void {
    this.applySeo();

    this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.onNavigationStart(event);
      } else if (event instanceof NavigationEnd) {
        this.applySeo();
        this.ruta.set(event.urlAfterRedirects.split(/[?#]/)[0]);
        this.estadisticas.pagina();
        // En la primera carga manda el navegador: recarga (F5) o enlace con #ancla.
        if (event.id > 1 && !this.isHistoryNavigation) this.scrollTo(0);
      } else if (event instanceof Scroll && this.isHistoryNavigation) {
        this.scrollTo(event.position?.[1] ?? 0);
      }
    });

    if (!this.isBrowser) return;
    this.trackScroll();
    this.trackBackGesture();
    this.estadisticas.iniciar();
  }

  /** Lleva el teclado al principio de la página, sin pasar por todo el menú. */
  saltarAlContenido(event: Event): void {
    event.preventDefault();
    this.contenido().nativeElement.focus();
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

  private onNavigationStart(event: NavigationStart): void {
    this.isHistoryNavigation = event.navigationTrigger === 'popstate';
    if (!this.isBrowser) return;
    // Dentro de la web el scroll lo restauramos nosotros, cuando la página ya tiene su altura.
    if (event.id > 1) history.scrollRestoration = 'manual';
    if (!this.isHistoryNavigation) document.documentElement.classList.remove('sin-telon');
  }

  private scrollTo(top: number): void {
    if (!this.isBrowser) return;
    window.scrollTo({ top, behavior: 'instant' });
    // Sin esperar al evento de scroll: el menú tiene que estar listo al empezar la animación.
    this.isAtTop.set(window.scrollY <= 0);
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

  /** En el móvil, deslizar para volver ya trae la animación del navegador: no se suma la nuestra. */
  private trackBackGesture(): void {
    const onPopState = (event: PopStateEvent) =>
      document.documentElement.classList.toggle('sin-telon', event.hasUAVisualTransition === true);
    window.addEventListener('popstate', onPopState);
    this.destroyRef.onDestroy(() => window.removeEventListener('popstate', onPopState));
  }
}
