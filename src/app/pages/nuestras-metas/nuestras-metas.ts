import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nuestras-metas',
  imports: [CommonModule],
  templateUrl: './nuestras-metas.html',
  styleUrl: './nuestras-metas.css',
})
export class NuestrasMetas implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('mvvImage') mvvImage!: ElementRef;
  @ViewChildren('mvvCard') mvvCards!: QueryList<ElementRef>;
  @ViewChildren('valorBentoCard') valorBentoCards!: QueryList<ElementRef>;
  @ViewChildren('metaBentoCard') metaBentoCards!: QueryList<ElementRef>;
  @ViewChild('visionContent') visionContent!: ElementRef;
  @ViewChild('visionImage') visionImage!: ElementRef;

  private mvvImageObserver: IntersectionObserver | null = null;
  private mvvCardsObserver: IntersectionObserver | null = null;
  private valorBentoObserver: IntersectionObserver | null = null;
  private metaBentoObserver: IntersectionObserver | null = null;
  private visionObserver: IntersectionObserver | null = null;
  private hasAnimatedMvvImage = false;
  private animatedMvvCards = new Set<number>();
  private animatedValorBentoCards = new Set<number>();
  private animatedMetaBentoCards = new Set<number>();
  private hasAnimatedVisionContent = false;
  private hasAnimatedVisionImage = false;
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
    if (this.mvvImageObserver) {
      this.mvvImageObserver.disconnect();
    }
    if (this.mvvCardsObserver) {
      this.mvvCardsObserver.disconnect();
    }
    if (this.valorBentoObserver) {
      this.valorBentoObserver.disconnect();
    }
    if (this.metaBentoObserver) {
      this.metaBentoObserver.disconnect();
    }
    if (this.visionObserver) {
      this.visionObserver.disconnect();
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
        const mvvImageRect = this.mvvImage?.nativeElement?.getBoundingClientRect();
        if (mvvImageRect && mvvImageRect.bottom < 0) {
          this.hasAnimatedMvvImage = false;
          this.resetMvvImage();
        }

        // Reset MVV cards
        this.mvvCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedMvvCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        // Reset valor bento cards
        this.valorBentoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedValorBentoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        // Reset meta bento cards
        this.metaBentoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedMetaBentoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        // Reset vision section
        const visionContentRect = this.visionContent?.nativeElement?.getBoundingClientRect();
        const visionImageRect = this.visionImage?.nativeElement?.getBoundingClientRect();
        if (visionContentRect && visionContentRect.bottom < 0) {
          this.hasAnimatedVisionContent = false;
          this.resetVisionContent();
        }
        if (visionImageRect && visionImageRect.bottom < 0) {
          this.hasAnimatedVisionImage = false;
          this.resetVisionImage();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para MVV image (fade-in-right)
    this.mvvImageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedMvvImage) {
              if (!this.hasAnimatedMvvImage) {
                this.animateMvvImage();
                this.hasAnimatedMvvImage = true;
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

    if (this.mvvImage?.nativeElement) {
      this.mvvImageObserver.observe(this.mvvImage.nativeElement);
    }

    // Observer para MVV cards
    this.mvvCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedMvvCards.has(cardIndex)) {
              if (!this.animatedMvvCards.has(cardIndex)) {
                this.animateMvvCard(entry.target as HTMLElement, cardIndex);
                this.animatedMvvCards.add(cardIndex);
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

    this.mvvCards.changes.subscribe(() => {
      this.mvvCards.forEach((card) => {
        if (card.nativeElement && this.mvvCardsObserver) {
          this.mvvCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.mvvCards.length > 0) {
      this.mvvCards.forEach((card) => {
        if (card.nativeElement && this.mvvCardsObserver) {
          this.mvvCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para valor bento cards
    this.valorBentoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedValorBentoCards.has(cardIndex)) {
              if (!this.animatedValorBentoCards.has(cardIndex)) {
                this.animateValorBentoCard(entry.target as HTMLElement, cardIndex);
                this.animatedValorBentoCards.add(cardIndex);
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

    this.valorBentoCards.changes.subscribe(() => {
      this.valorBentoCards.forEach((card) => {
        if (card.nativeElement && this.valorBentoObserver) {
          this.valorBentoObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.valorBentoCards.length > 0) {
      this.valorBentoCards.forEach((card) => {
        if (card.nativeElement && this.valorBentoObserver) {
          this.valorBentoObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para meta bento cards
    this.metaBentoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedMetaBentoCards.has(cardIndex)) {
              if (!this.animatedMetaBentoCards.has(cardIndex)) {
                this.animateMetaBentoCard(entry.target as HTMLElement, cardIndex);
                this.animatedMetaBentoCards.add(cardIndex);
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

    this.metaBentoCards.changes.subscribe(() => {
      this.metaBentoCards.forEach((card) => {
        if (card.nativeElement && this.metaBentoObserver) {
          this.metaBentoObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.metaBentoCards.length > 0) {
      this.metaBentoCards.forEach((card) => {
        if (card.nativeElement && this.metaBentoObserver) {
          this.metaBentoObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para vision section
    this.visionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedVisionContent) {
              if (!this.hasAnimatedVisionContent && entry.target === this.visionContent?.nativeElement) {
                this.animateVisionContent();
                this.hasAnimatedVisionContent = true;
              }
              if (!this.hasAnimatedVisionImage && entry.target === this.visionImage?.nativeElement) {
                this.animateVisionImage();
                this.hasAnimatedVisionImage = true;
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

    if (this.visionContent?.nativeElement) {
      this.visionObserver.observe(this.visionContent.nativeElement);
    }
    if (this.visionImage?.nativeElement) {
      this.visionObserver.observe(this.visionImage.nativeElement);
    }
  }

  animateMvvImage() {
    if (this.mvvImage?.nativeElement) {
      this.mvvImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetMvvImage() {
    if (this.mvvImage?.nativeElement) {
      this.mvvImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateMvvCard(card: HTMLElement, index: number) {
    // Primera card (Misión): fade-in-left
    // Segunda card (Visión): fade-in-up
    // Tercera card (Valores): fade-in-right
    if (index === 0) {
      card.classList.add('fade-in-left');
    } else if (index === 1) {
      card.classList.add('fade-in-up');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateValorBentoCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateMetaBentoCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateVisionContent() {
    if (this.visionContent?.nativeElement) {
      this.visionContent.nativeElement.classList.add('fade-in-left');
    }
  }

  resetVisionContent() {
    if (this.visionContent?.nativeElement) {
      this.visionContent.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateVisionImage() {
    if (this.visionImage?.nativeElement) {
      this.visionImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetVisionImage() {
    if (this.visionImage?.nativeElement) {
      this.visionImage.nativeElement.classList.remove('fade-in-right');
    }
  }
}
