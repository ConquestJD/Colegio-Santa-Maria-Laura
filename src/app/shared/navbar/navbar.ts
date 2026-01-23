import { Component, signal, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit, NgZone, Input } from '@angular/core';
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
  @ViewChild('logoImage', { static: false }) logoImage?: ElementRef<HTMLImageElement>;
  @ViewChild('navList', { static: false }) navList?: ElementRef<HTMLUListElement>;
  
  isMenuOpen = signal(false);
  openDropdown = signal<string | null>(null);
  @Input() isAtTop = true;
  private routerSubscription?: Subscription;
  private resizeSubscription?: Subscription;

  constructor(
    private router: Router, 
    private elementRef: ElementRef,
    private ngZone: NgZone
  ) {}

  ngOnInit() {
    // Suscribirse a los eventos de navegación
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Cerrar submenús y menú móvil al navegar
        this.openDropdown.set(null);
        this.isMenuOpen.set(false);
        // Usar setTimeout para asegurar que Angular haya completado el cambio de vista
        setTimeout(() => {
          this.restartAnimations();
        }, 50);
      });

    // Suscribirse al evento de scroll fuera de NgZone para mejor performance
    if (typeof window !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        this.resizeSubscription = fromEvent(window, 'resize', { passive: true })
          .pipe(throttleTime(100))
          .subscribe(() => {
            this.ngZone.run(() => {
              this.updateNavbarHeight();
            });
          });
      });
    }
  }

  ngAfterViewInit() {
    // Asegurar que las animaciones se ejecuten al cargar inicialmente
    setTimeout(() => this.restartAnimations(), 0);
    setTimeout(() => this.updateNavbarHeight(), 0);
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.resizeSubscription) {
      this.resizeSubscription.unsubscribe();
    }
  }

  private updateNavbarHeight() {
    if (typeof document === 'undefined') {
      return;
    }
    const navbar = this.elementRef.nativeElement.querySelector('.navbar') as HTMLElement | null;
    if (navbar) {
      document.documentElement.style.setProperty('--navbar-height', `${navbar.offsetHeight}px`);
    }
  }

  restartAnimations() {
    // Reiniciar animación del logo
    const logoImage = this.elementRef.nativeElement.querySelector('.logo-image') as HTMLElement;
    if (logoImage) {
      // Desactivar animación y resetear valores
      logoImage.classList.add('restart');
      logoImage.style.opacity = '0';
      logoImage.style.transform = 'scale(0.9)';
      // Forzar reflow
      void logoImage.offsetWidth;
      // Remover restart y restaurar estilos para reiniciar animación
      setTimeout(() => {
        logoImage.classList.remove('restart');
        logoImage.style.opacity = '';
        logoImage.style.transform = '';
        void logoImage.offsetWidth;
      }, 10);
    }

    // Reiniciar animaciones de los enlaces
    const animatedLinks = this.elementRef.nativeElement.querySelectorAll('.animate-slide-up-fade') as NodeListOf<HTMLElement>;
    animatedLinks.forEach((link: HTMLElement, index: number) => {
      // Desactivar animación y resetear valores
      link.classList.add('restart');
      link.style.opacity = '0';
      link.style.transform = 'translateY(8px)';
      // Forzar reflow
      void link.offsetWidth;
      // Remover restart y restaurar estilos con delay escalonado
      setTimeout(() => {
        link.classList.remove('restart');
        link.style.opacity = '';
        link.style.transform = '';
        void link.offsetWidth;
      }, 10 + (index * 20));
    });
  }

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  /** Dispositivos con ratón (hover), no touch. */
  private hasHover(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  }

  /** Solo para móvil: usar viewport para saber si mostramos menú colapsado. */
  private isMobileViewport(): boolean {
    return typeof window !== 'undefined' && window.innerWidth <= 968;
  }

  onDropdownMouseEnter(dropdown: string) {
    if (this.hasHover()) {
      this.openDropdown.set(dropdown);
    }
  }

  onDropdownMouseLeave() {
    if (this.hasHover()) {
      this.openDropdown.set(null);
    }
  }

  onDropdownClick(event: Event, dropdown: string) {
    event.preventDefault();
    if (this.isMobileViewport()) {
      this.toggleDropdown(dropdown);
    }
  }

  private toggleDropdown(dropdown: string) {
    this.openDropdown.update(current =>
      current === dropdown ? null : dropdown
    );
  }
}
