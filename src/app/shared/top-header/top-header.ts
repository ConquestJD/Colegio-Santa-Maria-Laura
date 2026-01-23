import { Component, OnInit, OnDestroy, ElementRef, AfterViewInit, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-top-header',
  imports: [],
  templateUrl: './top-header.html',
  styleUrl: './top-header.css',
})
export class TopHeader implements OnInit, OnDestroy, AfterViewInit {
  private routerSubscription?: Subscription;
  private scrollHandler?: () => void;
  isAtTop = signal(true);

  constructor(private router: Router, private elementRef: ElementRef) {}

  ngOnInit() {
    // Suscribirse a los eventos de navegación
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Usar setTimeout para asegurar que Angular haya completado el cambio de vista
        setTimeout(() => {
          this.restartAnimations();
          this.updateScrollState();
        }, 50);
      });

    if (typeof window !== 'undefined') {
      this.scrollHandler = () => this.updateScrollState();
      window.addEventListener('scroll', this.scrollHandler, { passive: true });
      this.updateScrollState();
    }
  }

  ngAfterViewInit() {
    // Asegurar que las animaciones se ejecuten al cargar inicialmente
    setTimeout(() => this.restartAnimations(), 0);
    setTimeout(() => this.updateHeaderOffset(), 0);
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.scrollHandler && typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  private updateScrollState() {
    if (typeof window === 'undefined') {
      return;
    }
    this.isAtTop.set(window.scrollY <= 10);
    this.updateHeaderOffset();
  }

  private updateHeaderOffset() {
    if (typeof document === 'undefined') {
      return;
    }
    const header = this.elementRef.nativeElement.querySelector('.top-header') as HTMLElement | null;
    const height = this.isAtTop() && header ? header.offsetHeight : 0;
    document.documentElement.style.setProperty('--top-header-height', `${height}px`);
  }

  restartAnimations() {
    // Reiniciar animación slide-in-left (contact-info)
    const contactInfo = this.elementRef.nativeElement.querySelector('.animate-slide-in-left') as HTMLElement;
    if (contactInfo) {
      // Desactivar animación y resetear valores
      contactInfo.classList.add('restart');
      contactInfo.style.opacity = '0';
      contactInfo.style.transform = 'translateX(-30px)';
      // Forzar reflow
      void contactInfo.offsetWidth;
      // Remover restart y restaurar estilos para reiniciar animación
      setTimeout(() => {
        contactInfo.classList.remove('restart');
        contactInfo.style.opacity = '';
        contactInfo.style.transform = '';
        void contactInfo.offsetWidth;
      }, 10);
    }

    // Reiniciar animación slide-in-right (social-links)
    const socialLinks = this.elementRef.nativeElement.querySelector('.animate-slide-in-right') as HTMLElement;
    if (socialLinks) {
      // Desactivar animación y resetear valores
      socialLinks.classList.add('restart');
      socialLinks.style.opacity = '0';
      socialLinks.style.transform = 'translateX(30px)';
      // Forzar reflow
      void socialLinks.offsetWidth;
      // Remover restart y restaurar estilos para reiniciar animación
      setTimeout(() => {
        socialLinks.classList.remove('restart');
        socialLinks.style.opacity = '';
        socialLinks.style.transform = '';
        void socialLinks.offsetWidth;
      }, 10);
    }
  }
}
