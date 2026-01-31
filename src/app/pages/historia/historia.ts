import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historia',
  imports: [CommonModule],
  templateUrl: './historia.html',
  styleUrl: './historia.css',
})
export class Historia implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('introContent') introContent!: ElementRef;
  @ViewChild('introImage') introImage!: ElementRef;
  @ViewChildren('timelineItem') timelineItemRefs!: QueryList<ElementRef>;
  @ViewChildren('highlightCard') highlightCards!: QueryList<ElementRef>;

  private introObserver: IntersectionObserver | null = null;
  private timelineObserver: IntersectionObserver | null = null;
  private highlightsObserver: IntersectionObserver | null = null;
  private hasAnimatedIntro = false;
  private hasAnimatedImage = false;
  private animatedTimelineItems = new Set<number>();
  private animatedHighlightCards = new Set<number>();
  private lastScrollY = 0;
  private isScrollingDown = true;

  timelineItems = [
    {
      year: '1993',
      title: 'Fundación y Nivel Inicial',
      description: 'Fundación de la Asociación Civil Laura de Santa Catalina y reconocimiento oficial del Nivel Inicial mediante Resolución Directoral Nº 0219 – 1993 - DREA.'
    },
    {
      year: '1999',
      title: 'Ampliación a Primaria',
      description: 'Ampliación del servicio educativo al Nivel Primaria con Resolución Directoral Nº 0685 – 1999 - DREA.'
    },
    {
      year: '2007',
      title: 'Ampliación a Secundaria',
      description: 'Ampliación del servicio educativo al Nivel Secundaria con Resolución Directoral Nº 0180 – 2007 - DREA, completando así los tres niveles educativos.'
    }
  ];

  highlights = [
    {
      title: 'Educación Personalizada',
      description: 'Atención individualizada a cada estudiante, reconociendo sus necesidades y potencialidades únicas.',
      iconSvg: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>`
    },
    {
      title: 'Valores de Laura Montoya',
      description: 'Virtudes humanas encarnadas en la Beata Laura Montoya Upegui como verdadero modelo de vida.',
      iconSvg: `<path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>`
    },
    {
      title: 'Proyecto Curricular',
      description: 'Diseñado según las necesidades de aprendizaje urgentes de nuestros estudiantes.',
      iconSvg: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>`
    }
  ];

  ngOnInit() {}

  ngAfterViewInit() {
    // Solo ejecutar en el navegador
    if (typeof window !== 'undefined') {
      this.setupScrollAnimations();
    }
  }

  ngOnDestroy() {
    if (this.introObserver) {
      this.introObserver.disconnect();
    }
    if (this.timelineObserver) {
      this.timelineObserver.disconnect();
    }
    if (this.highlightsObserver) {
      this.highlightsObserver.disconnect();
    }
  }

  setupScrollAnimations() {
    // Verificar que estamos en el navegador (no en SSR)
    if (typeof window === 'undefined') {
      return;
    }

    // Inicializar lastScrollY
    this.lastScrollY = window.scrollY;

    // Track scroll direction
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      this.isScrollingDown = currentScrollY >= this.lastScrollY;
      this.lastScrollY = currentScrollY;

      // Reset animation flags when scrolling up past the section
      if (!this.isScrollingDown) {
        const introContentRect = this.introContent?.nativeElement?.getBoundingClientRect();
        const introImageRect = this.introImage?.nativeElement?.getBoundingClientRect();
        
        if (introContentRect && introContentRect.bottom < 0) {
          this.hasAnimatedIntro = false;
          this.resetIntroContent();
        }
        if (introImageRect && introImageRect.bottom < 0) {
          this.hasAnimatedImage = false;
          this.resetIntroImage();
        }

        // Reset timeline items
        this.timelineItemRefs.forEach((item) => {
          const itemRect = item.nativeElement?.getBoundingClientRect();
          if (itemRect && itemRect.bottom < 0) {
            const itemIndex = parseInt(item.nativeElement.getAttribute('data-index') || '0');
            this.animatedTimelineItems.delete(itemIndex);
            item.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        // Reset highlight cards
        this.highlightCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedHighlightCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para intro content (fade-in-left)
    this.introObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedIntro) {
              if (!this.hasAnimatedIntro && entry.target === this.introContent?.nativeElement) {
                this.animateIntroContent();
                this.hasAnimatedIntro = true;
              }
              if (!this.hasAnimatedImage && entry.target === this.introImage?.nativeElement) {
                this.animateIntroImage();
                this.hasAnimatedImage = true;
              }
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '50px'
      }
    );

    // Observar los elementos de intro
    if (this.introContent?.nativeElement) {
      this.introObserver.observe(this.introContent.nativeElement);
    }
    if (this.introImage?.nativeElement) {
      this.introObserver.observe(this.introImage.nativeElement);
    }

    // Observer para timeline items
    this.timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedTimelineItems.has(itemIndex)) {
              if (!this.animatedTimelineItems.has(itemIndex)) {
                this.animateTimelineItem(entry.target as HTMLElement, itemIndex);
                this.animatedTimelineItems.add(itemIndex);
              }
            }
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '50px'
      }
    );

    // Observar las timeline items después de que se rendericen
    this.timelineItemRefs.changes.subscribe(() => {
      this.timelineItemRefs.forEach((item) => {
        if (item.nativeElement && this.timelineObserver) {
          this.timelineObserver.observe(item.nativeElement);
        }
      });
    });

    // Observar las timeline items iniciales si ya están disponibles
    if (this.timelineItemRefs.length > 0) {
      this.timelineItemRefs.forEach((item) => {
        if (item.nativeElement && this.timelineObserver) {
          this.timelineObserver.observe(item.nativeElement);
        }
      });
    }

    // Observer para highlight cards
    this.highlightsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedHighlightCards.has(cardIndex)) {
              if (!this.animatedHighlightCards.has(cardIndex)) {
                this.animateHighlightCard(entry.target as HTMLElement, cardIndex);
                this.animatedHighlightCards.add(cardIndex);
              }
            }
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '50px'
      }
    );

    // Observar las highlight cards después de que se rendericen
    this.highlightCards.changes.subscribe(() => {
      this.highlightCards.forEach((card) => {
        if (card.nativeElement && this.highlightsObserver) {
          this.highlightsObserver.observe(card.nativeElement);
        }
      });
    });

    // Observar las highlight cards iniciales si ya están disponibles
    if (this.highlightCards.length > 0) {
      this.highlightCards.forEach((card) => {
        if (card.nativeElement && this.highlightsObserver) {
          this.highlightsObserver.observe(card.nativeElement);
        }
      });
    }
  }

  animateIntroContent() {
    if (this.introContent?.nativeElement) {
      this.introContent.nativeElement.classList.add('fade-in-left');
    }
  }

  resetIntroContent() {
    if (this.introContent?.nativeElement) {
      this.introContent.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateIntroImage() {
    if (this.introImage?.nativeElement) {
      this.introImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetIntroImage() {
    if (this.introImage?.nativeElement) {
      this.introImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateTimelineItem(item: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para impares, fade-in-right para pares
    if (index % 2 === 0) {
      item.classList.add('fade-in-left');
    } else {
      item.classList.add('fade-in-right');
    }
  }

  animateHighlightCard(card: HTMLElement, index: number) {
    // Primera card: fade-in-left, segunda: fade-in-up, tercera: fade-in-right
    if (index === 0) {
      card.classList.add('fade-in-left');
    } else if (index === 1) {
      card.classList.add('fade-in-up');
    } else {
      card.classList.add('fade-in-right');
    }
  }
}
