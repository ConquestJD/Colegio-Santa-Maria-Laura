import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nuestra-institucion',
  imports: [CommonModule],
  templateUrl: './nuestra-institucion.html',
  styleUrl: './nuestra-institucion.css',
})
export class NuestraInstitucion implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('introText') introText!: ElementRef;
  @ViewChild('introImage') introImage!: ElementRef;
  @ViewChild('organigramaContainer') organigramaContainer!: ElementRef;
  @ViewChildren('valorCard') valorCards!: QueryList<ElementRef>;

  private introTextObserver: IntersectionObserver | null = null;
  private introImageObserver: IntersectionObserver | null = null;
  private organigramaObserver: IntersectionObserver | null = null;
  private valorCardsObserver: IntersectionObserver | null = null;
  private hasAnimatedIntroText = false;
  private hasAnimatedIntroImage = false;
  private hasAnimatedOrganigrama = false;
  private animatedValorCards = new Set<number>();
  private lastScrollY = 0;
  private isScrollingDown = true;

  ngOnInit() {}

  ngAfterViewInit() {
    // Solo ejecutar en el navegador
    if (typeof window !== 'undefined') {
      this.setupScrollAnimations();
    }
  }

  ngOnDestroy() {
    if (this.introTextObserver) {
      this.introTextObserver.disconnect();
    }
    if (this.introImageObserver) {
      this.introImageObserver.disconnect();
    }
    if (this.organigramaObserver) {
      this.organigramaObserver.disconnect();
    }
    if (this.valorCardsObserver) {
      this.valorCardsObserver.disconnect();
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
        const introTextRect = this.introText?.nativeElement?.getBoundingClientRect();
        const introImageRect = this.introImage?.nativeElement?.getBoundingClientRect();
        
        if (introTextRect && introTextRect.bottom < 0) {
          this.hasAnimatedIntroText = false;
          this.resetIntroText();
        }
        if (introImageRect && introImageRect.bottom < 0) {
          this.hasAnimatedIntroImage = false;
          this.resetIntroImage();
        }

        // Reset organigrama
        const organigramaRect = this.organigramaContainer?.nativeElement?.getBoundingClientRect();
        if (organigramaRect && organigramaRect.bottom < 0) {
          this.hasAnimatedOrganigrama = false;
          this.resetOrganigrama();
        }

        // Reset valor cards
        this.valorCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedValorCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para intro text (fade-in-left)
    this.introTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedIntroText) {
              if (!this.hasAnimatedIntroText) {
                this.animateIntroText();
                this.hasAnimatedIntroText = true;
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

    if (this.introText?.nativeElement) {
      this.introTextObserver.observe(this.introText.nativeElement);
    }

    // Observer para intro image (fade-in-right)
    this.introImageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedIntroImage) {
              if (!this.hasAnimatedIntroImage) {
                this.animateIntroImage();
                this.hasAnimatedIntroImage = true;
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

    if (this.introImage?.nativeElement) {
      this.introImageObserver.observe(this.introImage.nativeElement);
    }

    // Observer para organigrama (fade-in-up)
    this.organigramaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedOrganigrama) {
              if (!this.hasAnimatedOrganigrama) {
                this.animateOrganigrama();
                this.hasAnimatedOrganigrama = true;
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

    if (this.organigramaContainer?.nativeElement) {
      this.organigramaObserver.observe(this.organigramaContainer.nativeElement);
    }

    // Observer para valor cards
    this.valorCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedValorCards.has(cardIndex)) {
              if (!this.animatedValorCards.has(cardIndex)) {
                this.animateValorCard(entry.target as HTMLElement, cardIndex);
                this.animatedValorCards.add(cardIndex);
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

    // Observar las valor cards después de que se rendericen
    this.valorCards.changes.subscribe(() => {
      this.valorCards.forEach((card) => {
        if (card.nativeElement && this.valorCardsObserver) {
          this.valorCardsObserver.observe(card.nativeElement);
        }
      });
    });

    // Observar las valor cards iniciales si ya están disponibles
    if (this.valorCards.length > 0) {
      this.valorCards.forEach((card) => {
        if (card.nativeElement && this.valorCardsObserver) {
          this.valorCardsObserver.observe(card.nativeElement);
        }
      });
    }
  }

  animateIntroText() {
    if (this.introText?.nativeElement) {
      this.introText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetIntroText() {
    if (this.introText?.nativeElement) {
      this.introText.nativeElement.classList.remove('fade-in-left');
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

  animateOrganigrama() {
    if (this.organigramaContainer?.nativeElement) {
      this.organigramaContainer.nativeElement.classList.add('fade-in-up');
    }
  }

  resetOrganigrama() {
    if (this.organigramaContainer?.nativeElement) {
      this.organigramaContainer.nativeElement.classList.remove('fade-in-up');
    }
  }

  animateValorCard(card: HTMLElement, index: number) {
    // Primera card: fade-in-left, segunda: fade-in-up, tercera: fade-in-right, cuarta: fade-in-left
    if (index === 0) {
      card.classList.add('fade-in-left');
    } else if (index === 1) {
      card.classList.add('fade-in-up');
    } else if (index === 2) {
      card.classList.add('fade-in-right');
    } else {
      card.classList.add('fade-in-left');
    }
  }
}
