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
  inject,
  signal,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter, fromEvent, Subscription } from 'rxjs';
import { throttleTime } from 'rxjs/operators';
import { ADMISION, CONTACTO } from '../site-config';

type DropdownKey = 'institucion' | 'niveles' | 'servicios';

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
  readonly openDropdown = signal<DropdownKey | null>(null);

  /** Contact/brand constants reused in both desktop + mobile layouts */
  readonly telefono = '+51 983 615 460';
  readonly telefonoRaw = '51983615460';
  readonly email = CONTACTO.emailInfo;
  readonly admisionAnio = ADMISION.anio;
  readonly horario = 'Lun-Vie: 8:00 a.m. · 2:00 p.m. / 4:00 p.m. · 6:00 p.m.';
  readonly horarioMobile = 'Lun-Vie: 8:00-14:00 / 16:00-18:00';
  readonly whatsappUrl =
    'https://api.whatsapp.com/send?phone=51983615460&text=' +
    encodeURIComponent(
      'Hola Colegio Santa María Laura, quiero más información sobre el colegio.'
    );
  readonly facebookUrl = 'https://www.facebook.com/santamarialaura.edu.pe';

  private routerSub?: Subscription;
  private resizeSub?: Subscription;
  private focusOutTimer: ReturnType<typeof setTimeout> | null = null;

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
        this.closeAll();
      });

    if (this.isBrowser) {
      this.zone.runOutsideAngular(() => {
        this.resizeSub = fromEvent(window, 'resize', { passive: true })
          .pipe(throttleTime(120))
          .subscribe(() => this.zone.run(() => this.updateNavbarHeight()));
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
    if (this.focusOutTimer) clearTimeout(this.focusOutTimer);
    this.unlockBody();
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
    this.openDropdown.set(null);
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
    this.openDropdown.set(null);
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
    return this.isBrowser && window.innerWidth <= 1024;
  }

  onDropdownMouseEnter(dd: DropdownKey): void {
    if (this.hasHover() && !this.isMobileViewport()) {
      this.openDropdown.set(dd);
    }
  }

  onDropdownMouseLeave(): void {
    if (this.hasHover() && !this.isMobileViewport()) {
      this.openDropdown.set(null);
    }
  }

  onDropdownClick(event: Event, dd: DropdownKey): void {
    event.preventDefault();
    event.stopPropagation();
    // Con ratón ya se abrió al pasar por encima: el clic no debe cerrarlo.
    // detail es 0 cuando el "clic" viene del teclado, que sí alterna.
    const isMouseClick = (event as MouseEvent).detail > 0;
    if (isMouseClick && this.hasHover() && !this.isMobileViewport()) {
      this.openDropdown.set(dd);
      return;
    }
    this.openDropdown.update((cur) => (cur === dd ? null : dd));
  }

  onDropdownFocusIn(dd: DropdownKey): void {
    if (this.focusOutTimer) {
      clearTimeout(this.focusOutTimer);
      this.focusOutTimer = null;
    }
    // Recibir el foco no abre el panel (lo hace Intro, Espacio o tocar): si lo abriera,
    // el propio clic lo cerraría. Solo se cierra el que hubiera quedado abierto.
    if (!this.isMobileViewport() && this.openDropdown() !== dd) {
      this.openDropdown.set(null);
    }
  }

  onDropdownFocusOut(): void {
    if (!this.isMobileViewport()) {
      this.focusOutTimer = setTimeout(
        () => this.openDropdown.set(null),
        150
      );
    }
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
      this.openDropdown.set(null);
    }
  }
}
