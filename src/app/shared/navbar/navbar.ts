import {
  Component,
  signal,
  OnInit,
  OnDestroy,
  ElementRef,
  AfterViewInit,
  NgZone,
  Input,
} from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter, Subscription, fromEvent } from 'rxjs';
import { throttleTime } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnDestroy, AfterViewInit {
  isMenuOpen = signal(false);
  openDropdown = signal<string | null>(null);
  @Input() isAtTop = true;

  private routerSub?: Subscription;
  private resizeSub?: Subscription;
  private focusOutTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private router: Router,
    private el: ElementRef,
    private ngZone: NgZone,
  ) {}

  /* ── Lifecycle ── */
  ngOnInit() {
    this.routerSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.openDropdown.set(null);
        this.isMenuOpen.set(false);
      });

    if (typeof window !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        this.resizeSub = fromEvent(window, 'resize', { passive: true })
          .pipe(throttleTime(120))
          .subscribe(() => this.ngZone.run(() => this.updateNavbarHeight()));
      });
    }
  }

  ngAfterViewInit() {
    setTimeout(() => this.updateNavbarHeight(), 0);
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
    this.resizeSub?.unsubscribe();
    if (this.focusOutTimer) clearTimeout(this.focusOutTimer);
  }

  /* ── Navbar height CSS var ── */
  private updateNavbarHeight() {
    if (typeof document === 'undefined') return;
    const navbar = this.el.nativeElement.querySelector('.navbar') as HTMLElement | null;
    if (navbar) {
      document.documentElement.style.setProperty('--navbar-height', `${navbar.offsetHeight}px`);
    }
  }

  /* ── Mobile menu ── */
  toggleMenu() {
    this.isMenuOpen.update((v) => !v);
    if (!this.isMenuOpen()) {
      this.openDropdown.set(null);
    }
  }

  /* ── Hover (desktop only) ── */
  private hasHover(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  }

  private isMobileViewport(): boolean {
    return typeof window !== 'undefined' && window.innerWidth <= 968;
  }

  onDropdownMouseEnter(dd: string) {
    if (this.hasHover()) this.openDropdown.set(dd);
  }

  onDropdownMouseLeave() {
    if (this.hasHover()) this.openDropdown.set(null);
  }

  /* ── Click (mobile toggle) ── */
  onDropdownClick(event: Event, dd: string) {
    event.preventDefault();
    if (this.isMobileViewport()) {
      this.openDropdown.update((cur) => (cur === dd ? null : dd));
    }
  }

  /* ── Keyboard / focus (desktop a11y) ── */
  onDropdownFocusIn(dd: string) {
    if (this.focusOutTimer) {
      clearTimeout(this.focusOutTimer);
      this.focusOutTimer = null;
    }
    if (!this.isMobileViewport()) {
      this.openDropdown.set(dd);
    }
  }

  onDropdownFocusOut() {
    if (!this.isMobileViewport()) {
      this.focusOutTimer = setTimeout(() => this.openDropdown.set(null), 150);
    }
  }
}
