import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  Injector,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { Location, isPlatformBrowser } from '@angular/common';
import { filter, fromEvent, Subscription } from 'rxjs';
import { throttleTime } from 'rxjs/operators';
import { GrupoMenuClave, MENU } from '../navegacion';
import { ADMISION, CONTACTO, INFORMES_URL } from '../site-config';

/** Hasta este ancho se usa el menú del móvil. Es el mismo corte que en navbar.css. */
const ANCHO_MOVIL = 1024;

/** Milisegundos de margen: cruzar el menú con el ratón no abre paneles y un desliz no los cierra. */
const ESPERA_ABRIR = 100;
const ESPERA_CERRAR = 220;

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar implements OnInit, OnDestroy, AfterViewInit {
  /** True when the page scroll is at the very top. */
  @Input() isAtTop = true;

  readonly isMenuOpen = signal(false);
  readonly openDropdown = signal<GrupoMenuClave | null>(null);
  /** Se pasa de un panel a otro: el cambio es directo, sin que se vea la página por detrás. */
  readonly isSwitching = signal(false);
  /** Las fotos de los paneles no se descargan hasta que se abre el primero. */
  readonly showPhotos = signal(false);

  readonly menu = MENU;
  readonly contacto = CONTACTO;
  readonly informesUrl = INFORMES_URL;
  readonly admisionAnio = ADMISION.anio;

  // La dirección se lee de Location porque al arrancar el router todavía dice '/':
  // así el menú no aparece un instante transparente en las páginas interiores.
  private readonly location = inject(Location);
  private readonly pagina = signal(this.paginaActual());

  /** Páginas que empiezan con un video o una foto a pantalla completa; en el resto el menú es blanco. */
  readonly sobreFoto = computed(() => ['/', '/infraestructura'].includes(this.pagina()));
  readonly grupoActual = computed(
    () => MENU.find((g) => g.enlaces.some((e) => e.ruta === this.pagina()))?.clave ?? null
  );

  private routerSub?: Subscription;
  private resizeSub?: Subscription;
  private hoverTimer?: ReturnType<typeof setTimeout>;

  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.routerSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.pagina.set(this.paginaActual());
        this.closeAll();
      });

    if (this.isBrowser) {
      this.zone.runOutsideAngular(() => {
        this.resizeSub = fromEvent(window, 'resize', { passive: true })
          .pipe(throttleTime(120))
          .subscribe(() => this.zone.run(() => this.onResize()));
      });
    }
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    setTimeout(() => this.updateNavbarHeight(), 0);
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.resizeSub?.unsubscribe();
    clearTimeout(this.hoverTimer);
    this.unlockBody();
  }

  private paginaActual(): string {
    return '/' + this.location.path().split(/[?#]/)[0].replace(/^\/|\/$/g, '');
  }

  private onResize(): void {
    this.updateNavbarHeight();
    // Al girar una tableta el menú del móvil deja de existir: la página no puede quedar bloqueada.
    if (this.isMenuOpen() && !this.isMobileViewport()) this.closeAll();
  }

  /* ─────────────────────────────────────────────────────────────
     Navbar height CSS var (for layouts that need it)
     ───────────────────────────────────────────────────────────── */
  private updateNavbarHeight(): void {
    if (!this.isBrowser) return;
    const navbar = this.host.nativeElement.querySelector(
      '.nv'
    ) as HTMLElement | null;
    if (navbar) {
      document.documentElement.style.setProperty(
        '--navbar-height',
        `${navbar.offsetHeight}px`
      );
    }
  }

  /* ─────────────────────────────────────────────────────────────
     Mobile drawer
     ───────────────────────────────────────────────────────────── */
  toggleMenu(): void {
    if (this.isMenuOpen()) {
      this.closeMenu();
      return;
    }
    this.showDropdown(null);
    this.isMenuOpen.set(true);
    this.lockBody();
    this.focusAfterRender('.nv-drawer__close');
  }

  closeMenu(): void {
    if (this.isMenuOpen()) {
      this.closeAll();
      this.focusAfterRender('.nv-burger');
    }
  }

  /** Con el menú abierto, el tabulador da la vuelta dentro de él en vez de salir a la página. */
  onDrawerTab(event: Event): void {
    const drawer = event.currentTarget as HTMLElement;
    const items = Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button')).filter(
      (el) => getComputedStyle(el).visibility !== 'hidden'
    );
    const goingBack = (event as KeyboardEvent).shiftKey;
    const edge = goingBack ? items[0] : items[items.length - 1];
    if (document.activeElement !== edge) return;
    event.preventDefault();
    (goingBack ? items[items.length - 1] : items[0]).focus();
  }

  private focusAfterRender(selector: string): void {
    if (!this.isBrowser) return;
    afterNextRender(
      () => (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.injector }
    );
  }

  private closeAll(): void {
    this.showDropdown(null);
    this.isMenuOpen.set(false);
    this.unlockBody();
  }

  private lockBody(): void {
    if (!this.isBrowser) return;
    document.documentElement.classList.add('is-nav-locked');
  }

  private unlockBody(): void {
    if (!this.isBrowser) return;
    document.documentElement.classList.remove('is-nav-locked');
  }

  /* ─────────────────────────────────────────────────────────────
     Desktop hover / mobile click
     ───────────────────────────────────────────────────────────── */
  private hasHover(): boolean {
    return this.isBrowser && window.matchMedia('(hover: hover)').matches;
  }

  private isMobileViewport(): boolean {
    return this.isBrowser && window.innerWidth <= ANCHO_MOVIL;
  }

  onDropdownMouseEnter(dd: GrupoMenuClave): void {
    if (this.hasHover() && !this.isMobileViewport()) {
      this.scheduleDropdown(dd, ESPERA_ABRIR);
    }
  }

  onDropdownMouseLeave(): void {
    if (this.hasHover() && !this.isMobileViewport()) {
      this.scheduleDropdown(null, ESPERA_CERRAR);
    }
  }

  private scheduleDropdown(dd: GrupoMenuClave | null, delay: number): void {
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => this.showDropdown(dd), delay);
  }

  private showDropdown(dd: GrupoMenuClave | null): void {
    clearTimeout(this.hoverTimer);
    const current = this.openDropdown();
    this.isSwitching.set(dd !== null && current !== null && current !== dd);
    if (dd && !this.isMobileViewport()) this.showPhotos.set(true);
    this.openDropdown.set(dd);
  }

  onDropdownClick(event: Event, dd: GrupoMenuClave): void {
    event.preventDefault();
    event.stopPropagation();
    // Con ratón ya se abrió al pasar por encima: el clic no debe cerrarlo.
    // detail es 0 cuando el "clic" viene del teclado, que sí alterna.
    const isMouseClick = (event as MouseEvent).detail > 0;
    if (isMouseClick && this.hasHover() && !this.isMobileViewport()) {
      this.showDropdown(dd);
      return;
    }
    this.showDropdown(this.openDropdown() === dd ? null : dd);
  }

  onDropdownFocusIn(dd: GrupoMenuClave): void {
    // Recibir el foco no abre el panel (lo hace Intro, Espacio o tocar): si lo abriera,
    // el propio clic lo cerraría. Solo se cierra el que hubiera quedado abierto.
    if (!this.isMobileViewport() && this.openDropdown() !== dd) {
      this.showDropdown(null);
    }
  }

  /** Cierra al salir con el tabulador. Un clic en una zona sin enlaces del panel no lo cierra. */
  onDropdownFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    const dropdown = event.currentTarget as HTMLElement;
    if (!this.isMobileViewport() && next && !dropdown.contains(next)) {
      this.showDropdown(null);
    }
  }

  onBackdropClick(): void {
    if (this.isMenuOpen()) this.closeMenu();
    else this.showDropdown(null);
  }

  /* ─────────────────────────────────────────────────────────────
     Keyboard · ESC closes everything
     ───────────────────────────────────────────────────────────── */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMenuOpen()) {
      this.closeMenu();
      return;
    }
    // Si el foco estaba dentro del panel, vuelve a su botón para no perderse.
    const openPanel = (this.host.nativeElement as HTMLElement).querySelector('.nv-dd.is-open');
    if (openPanel?.contains(document.activeElement)) {
      openPanel.querySelector('button')?.focus();
    }
    this.closeAll();
  }

  /** Tocar fuera cierra el panel (en tabletas no hay "ratón fuera"). */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.openDropdown() || this.isMenuOpen()) return;
    if (!(this.host.nativeElement as HTMLElement).contains(event.target as Node)) {
      this.showDropdown(null);
    }
  }
}
