import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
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
    const next = !this.isMenuOpen();
    this.isMenuOpen.set(next);
    if (!next) {
      this.openDropdown.set(null);
      this.unlockBody();
    } else {
      this.lockBody();
    }
  }

  closeMenu(): void {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
      this.openDropdown.set(null);
      this.unlockBody();
    }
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
    this.openDropdown.update((cur) => (cur === dd ? null : dd));
  }

  onDropdownFocusIn(dd: DropdownKey): void {
    if (this.focusOutTimer) {
      clearTimeout(this.focusOutTimer);
      this.focusOutTimer = null;
    }
    if (!this.isMobileViewport()) {
      this.openDropdown.set(dd);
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
    this.closeAll();
  }
}
