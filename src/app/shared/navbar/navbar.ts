import { Component, signal, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';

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
  private routerSubscription?: Subscription;

  constructor(private router: Router, private elementRef: ElementRef) {}

  ngOnInit() {
    // Suscribirse a los eventos de navegación
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Usar setTimeout para asegurar que Angular haya completado el cambio de vista
        setTimeout(() => {
          this.restartAnimations();
        }, 50);
      });
  }

  ngAfterViewInit() {
    // Asegurar que las animaciones se ejecuten al cargar inicialmente
    setTimeout(() => this.restartAnimations(), 0);
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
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

  toggleDropdown(dropdown: string) {
    this.openDropdown.update(current => 
      current === dropdown ? null : dropdown
    );
  }
}
