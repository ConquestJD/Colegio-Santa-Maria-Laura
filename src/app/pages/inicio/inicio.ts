import { Component, OnInit, OnDestroy, ViewChild, ViewChildren, ElementRef, AfterViewInit, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit, OnDestroy, AfterViewInit {
  currentSlide = 0;
  private slideInterval: any;

  hoveredNivelIndex: number | null = null;

  @ViewChild('welcomeStats') welcomeStats!: ElementRef;
  @ViewChild('welcomeImage') welcomeImage!: ElementRef;
  @ViewChild('statNumber1') statNumber1!: ElementRef;
  @ViewChild('statNumber2') statNumber2!: ElementRef;
  @ViewChild('statNumber3') statNumber3!: ElementRef;
  @ViewChildren('experienciaCard') experienciaCards!: QueryList<ElementRef>;

  private statsObserver: IntersectionObserver | null = null;
  private imageObserver: IntersectionObserver | null = null;
  private experienciaObserver: IntersectionObserver | null = null;
  private hasAnimatedStats = false;
  private hasAnimatedImage = false;
  private animatedExperienciaCards = new Set<number>();
  private lastScrollY = 0;
  private isScrollingDown = true;

  heroSlides = [
    {
      image: '/assets/inicio/hero/hero1.jpg',
      title: 'Excelencia Académica y Valores Cristianos',
      subtitle: 'Formando líderes del mañana con una educación integral de calidad mundial',
      buttonText: 'Conoce Nuestro Proyecto Educativo',
      link: '/nuestra-institucion'
    },
    {
      image: '/assets/inicio/hero/hero2.jpg',
      title: 'Admisión 2026 Abierta',
      subtitle: 'Únete a nuestra comunidad educativa y forma parte de una tradición de excelencia',
      buttonText: 'Iniciar Admisión',
      link: '/admision'
    }
  ];

  experienciaItems = [
    {
      image: '/assets/inicio/inicio-metodologia-innovadora.webp',
      title: 'Metodología Innovadora',
      description: 'Aprendizaje activo y colaborativo que desarrolla el pensamiento crítico y la creatividad.'
    },
    {
      image: '/assets/inicio/inicio-tecnologia-educativa.webp',
      title: 'Tecnología Educativa',
      description: 'Integración de herramientas tecnológicas de última generación en el proceso de enseñanza.'
    },
    {
      image: '/assets/inicio/inicio-deportes.jpg',
      title: 'Deportes y Arte',
      description: 'Programas deportivos y artísticos que complementan la formación académica integral.'
    },
    {
      image: '/assets/inicio/inicio-vida-espiritual.jpg',
      title: 'Vida Espiritual',
      description: 'Formación en valores cristianos que guían el desarrollo personal y comunitario.'
    }
  ];

  nivelesEducativos = [
    {
      nombre: 'Inicial',
      badge: '3-5 años',
      image: '/assets/inicio/inicio-inicial.webp',
      descripcion: 'Desarrollo integral de habilidades básicas y estimulación temprana en un ambiente seguro y acogedor.',
      features: [
        'Ambientes diseñados para el aprendizaje lúdico',
        'Estimulación temprana especializada',
        'Desarrollo de habilidades sociales',
        'Preparación para la primaria'
      ],
      link: '/niveles/inicial'
    },
    {
      nombre: 'Primaria',
      badge: '6-11 años',
      image: '/assets/inicio/inicio-primaria.webp',
      descripcion: 'Construcción de bases sólidas en conocimientos fundamentales, valores y habilidades para la vida.',
      features: [
        'Programa académico riguroso',
        'Formación en valores cristianos',
        'Desarrollo de competencias básicas',
        'Preparación para secundaria'
      ],
      link: '/niveles/primaria'
    },
    {
      nombre: 'Secundaria',
      badge: '12-16 años',
      image: '/assets/inicio/inicio-secundaria.webp',
      descripcion: 'Preparación integral para la universidad y el mundo profesional con excelencia académica.',
      features: [
        'Preparación universitaria avanzada',
        'Orientación vocacional',
        'Programas de liderazgo',
        'Alta tasa de ingreso universitario'
      ],
      link: '/niveles/secundaria'
    }
  ];

  afiliaciones = [
    { nombre: 'DREA Apurímac', logo: '/assets/inicio/afiliaciones/drea-apurimac.png' },
    { nombre: 'Ministerio de Educación de Perú', logo: '/assets/inicio/afiliaciones/logo-minedu.png' },
    { nombre: 'Perú Educa', logo: '/assets/inicio/afiliaciones/peruEducaca1.webp' },
    { nombre: 'UGEL Abancay', logo: '/assets/inicio/afiliaciones/ugel.png' },
    { nombre: 'Cienciano Filial SML', logo: '/assets/inicio/afiliaciones/cienciano-filial-sml-2023.png' },
    { nombre: 'Languages for Future SML', logo: '/assets/inicio/afiliaciones/languages-for-future-sml-2023.png' },
    { nombre: 'Certificación', logo: '/assets/inicio/afiliaciones/images.jpg' }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  ngAfterViewInit() {
    this.setupScrollAnimations();
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    if (this.statsObserver) {
      this.statsObserver.disconnect();
    }
    if (this.imageObserver) {
      this.imageObserver.disconnect();
    }
    if (this.experienciaObserver) {
      this.experienciaObserver.disconnect();
    }
  }

  setupScrollAnimations() {
    // Track scroll direction
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      this.isScrollingDown = currentScrollY > this.lastScrollY;
      this.lastScrollY = currentScrollY;

      // Reset animation flags when scrolling up past the section
      if (!this.isScrollingDown) {
        const statsRect = this.welcomeStats?.nativeElement?.getBoundingClientRect();
        const imageRect = this.welcomeImage?.nativeElement?.getBoundingClientRect();
        
        if (statsRect && statsRect.bottom < 0) {
          this.hasAnimatedStats = false;
          this.resetStats();
        }
        if (imageRect && imageRect.bottom < 0) {
          this.hasAnimatedImage = false;
          this.resetImage();
        }

        // Reset experiencia cards
        this.experienciaCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedExperienciaCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-right');
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para las estadísticas (contador)
    this.statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && this.isScrollingDown) {
            if (!this.hasAnimatedStats) {
              this.animateStats();
              this.hasAnimatedStats = true;
            }
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px'
      }
    );

    // Observer para la imagen (fade in left)
    this.imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && this.isScrollingDown) {
            if (!this.hasAnimatedImage) {
              this.animateImage();
              this.hasAnimatedImage = true;
            }
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px'
      }
    );

    // Observar los elementos
    if (this.welcomeStats?.nativeElement) {
      this.statsObserver.observe(this.welcomeStats.nativeElement);
    }
    if (this.welcomeImage?.nativeElement) {
      this.imageObserver.observe(this.welcomeImage.nativeElement);
    }

    // Observer para las cards de experiencia
    this.experienciaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && this.isScrollingDown) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (!this.animatedExperienciaCards.has(cardIndex)) {
              this.animateExperienciaCard(entry.target as HTMLElement, cardIndex);
              this.animatedExperienciaCards.add(cardIndex);
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px'
      }
    );

    // Observar las cards de experiencia después de que se rendericen
    // Usar changes subscription para detectar cuando las cards están disponibles
    this.experienciaCards.changes.subscribe(() => {
      this.experienciaCards.forEach((card) => {
        if (card.nativeElement && this.experienciaObserver) {
          this.experienciaObserver.observe(card.nativeElement);
        }
      });
    });

    // Observar las cards iniciales si ya están disponibles
    if (this.experienciaCards.length > 0) {
      this.experienciaCards.forEach((card) => {
        if (card.nativeElement && this.experienciaObserver) {
          this.experienciaObserver.observe(card.nativeElement);
        }
      });
    }
  }

  animateExperienciaCard(card: HTMLElement, index: number) {
    // Las primeras dos cards (0, 1) tienen fade-in-left
    // Las últimas dos cards (2, 3) tienen fade-in-right
    if (index < 2) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateStats() {
    // Animación para el primer número (30)
    if (this.statNumber1?.nativeElement) {
      const target = parseInt(this.statNumber1.nativeElement.getAttribute('data-target') || '30');
      this.animateCounter(this.statNumber1.nativeElement, 0, target, 2000, '+');
    }

    // Animación para el segundo número (21 Oct) - solo fade in
    if (this.statNumber2?.nativeElement) {
      this.statNumber2.nativeElement.textContent = '21 Oct';
      this.statNumber2.nativeElement.classList.add('animate-in');
    }

    // Animación para el tercer número (3)
    if (this.statNumber3?.nativeElement) {
      const target = parseInt(this.statNumber3.nativeElement.getAttribute('data-target') || '3');
      this.animateCounter(this.statNumber3.nativeElement, 0, target, 2000);
    }
  }

  resetStats() {
    if (this.statNumber1?.nativeElement) {
      this.statNumber1.nativeElement.textContent = '0';
      this.statNumber1.nativeElement.classList.remove('animate-in');
    }
    if (this.statNumber2?.nativeElement) {
      this.statNumber2.nativeElement.textContent = '21 Oct';
      this.statNumber2.nativeElement.classList.remove('animate-in');
    }
    if (this.statNumber3?.nativeElement) {
      this.statNumber3.nativeElement.textContent = '0';
      this.statNumber3.nativeElement.classList.remove('animate-in');
    }
  }

  animateCounter(element: HTMLElement, start: number, end: number, duration: number, prefix: string = '') {
    const startTime = performance.now();
    const isPlus = prefix === '+';

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      const current = Math.floor(start + (end - start) * easeOut);
      element.textContent = isPlus ? `${prefix}${current}` : `${current}`;
      element.classList.add('animate-in');

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = isPlus ? `${prefix}${end}` : `${end}`;
      }
    };

    requestAnimationFrame(animate);
  }

  animateImage() {
    if (this.welcomeImage?.nativeElement) {
      this.welcomeImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetImage() {
    if (this.welcomeImage?.nativeElement) {
      this.welcomeImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Cambia cada 5 segundos
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }

  previousSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    // Reiniciar el auto-slide
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    this.startAutoSlide();
  }

  onNivelEnter(index: number): void {
    this.hoveredNivelIndex = index;
  }

  onNivelLeave(): void {
    this.hoveredNivelIndex = null;
  }
}
