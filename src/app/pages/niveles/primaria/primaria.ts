import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-primaria',
  imports: [RouterLink, CommonModule],
  templateUrl: './primaria.html',
  styleUrl: './primaria.css',
})
export class Primaria implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('overviewCard') overviewCard!: ElementRef;
  @ViewChild('programCard') programCard!: ElementRef;
  @ViewChild('planTable') planTable!: ElementRef;
  @ViewChildren('infoCard') infoCards!: QueryList<ElementRef>;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private overviewCardObserver: IntersectionObserver | null = null;
  private programCardObserver: IntersectionObserver | null = null;
  private planTableObserver: IntersectionObserver | null = null;
  private infoCardsObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedOverviewCard = false;
  private hasAnimatedProgramCard = false;
  private hasAnimatedPlanTable = false;
  private animatedInfoCards = new Set<number>();
  private animatedGalleryItems = new Set<number>();
  private hasAnimatedCtaCard = false;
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
    if (this.overviewCardObserver) {
      this.overviewCardObserver.disconnect();
    }
    if (this.programCardObserver) {
      this.programCardObserver.disconnect();
    }
    if (this.planTableObserver) {
      this.planTableObserver.disconnect();
    }
    if (this.infoCardsObserver) {
      this.infoCardsObserver.disconnect();
    }
    if (this.galleryItemsObserver) {
      this.galleryItemsObserver.disconnect();
    }
    if (this.ctaCardObserver) {
      this.ctaCardObserver.disconnect();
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
        const overviewCardRect = this.overviewCard?.nativeElement?.getBoundingClientRect();
        const programCardRect = this.programCard?.nativeElement?.getBoundingClientRect();
        
        if (overviewCardRect && overviewCardRect.bottom < 0) {
          this.hasAnimatedOverviewCard = false;
          this.resetOverviewCard();
        }
        if (programCardRect && programCardRect.bottom < 0) {
          this.hasAnimatedProgramCard = false;
          this.resetProgramCard();
        }

        // Reset plan table
        const planTableRect = this.planTable?.nativeElement?.getBoundingClientRect();
        if (planTableRect && planTableRect.bottom < 0) {
          this.hasAnimatedPlanTable = false;
          this.resetPlanTable();
        }

        // Reset info cards
        this.infoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedInfoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        // Reset gallery items
        this.galleryItems.forEach((item) => {
          const itemRect = item.nativeElement?.getBoundingClientRect();
          if (itemRect && itemRect.bottom < 0) {
            const itemIndex = parseInt(item.nativeElement.getAttribute('data-index') || '0');
            this.animatedGalleryItems.delete(itemIndex);
            item.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        // Reset cta card
        const ctaCardRect = this.ctaCard?.nativeElement?.getBoundingClientRect();
        if (ctaCardRect && ctaCardRect.bottom < 0) {
          this.hasAnimatedCtaCard = false;
          this.resetCtaCard();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para overview card (fade-in-left)
    this.overviewCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedOverviewCard) {
              if (!this.hasAnimatedOverviewCard) {
                this.animateOverviewCard();
                this.hasAnimatedOverviewCard = true;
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

    if (this.overviewCard?.nativeElement) {
      this.overviewCardObserver.observe(this.overviewCard.nativeElement);
    }

    // Observer para program card (fade-in-right)
    this.programCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedProgramCard) {
              if (!this.hasAnimatedProgramCard) {
                this.animateProgramCard();
                this.hasAnimatedProgramCard = true;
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

    if (this.programCard?.nativeElement) {
      this.programCardObserver.observe(this.programCard.nativeElement);
    }

    // Observer para plan table (fade-in-up)
    this.planTableObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedPlanTable) {
              if (!this.hasAnimatedPlanTable) {
                this.animatePlanTable();
                this.hasAnimatedPlanTable = true;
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

    if (this.planTable?.nativeElement) {
      this.planTableObserver.observe(this.planTable.nativeElement);
    }

    // Observer para info cards
    this.infoCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedInfoCards.has(cardIndex)) {
              if (!this.animatedInfoCards.has(cardIndex)) {
                this.animateInfoCard(entry.target as HTMLElement, cardIndex);
                this.animatedInfoCards.add(cardIndex);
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

    // Observar las info cards después de que se rendericen
    this.infoCards.changes.subscribe(() => {
      this.infoCards.forEach((card) => {
        if (card.nativeElement && this.infoCardsObserver) {
          this.infoCardsObserver.observe(card.nativeElement);
        }
      });
    });

    // Observar las info cards iniciales si ya están disponibles
    if (this.infoCards.length > 0) {
      this.infoCards.forEach((card) => {
        if (card.nativeElement && this.infoCardsObserver) {
          this.infoCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para gallery items
    this.galleryItemsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedGalleryItems.has(itemIndex)) {
              if (!this.animatedGalleryItems.has(itemIndex)) {
                this.animateGalleryItem(entry.target as HTMLElement, itemIndex);
                this.animatedGalleryItems.add(itemIndex);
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

    // Observar las gallery items después de que se rendericen
    this.galleryItems.changes.subscribe(() => {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    });

    // Observar las gallery items iniciales si ya están disponibles
    if (this.galleryItems.length > 0) {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    }

    // Observer para cta card (fade-in-up)
    this.ctaCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedCtaCard) {
              if (!this.hasAnimatedCtaCard) {
                this.animateCtaCard();
                this.hasAnimatedCtaCard = true;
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

    if (this.ctaCard?.nativeElement) {
      this.ctaCardObserver.observe(this.ctaCard.nativeElement);
    }
  }

  animateOverviewCard() {
    if (this.overviewCard?.nativeElement) {
      this.overviewCard.nativeElement.classList.add('fade-in-left');
    }
  }

  resetOverviewCard() {
    if (this.overviewCard?.nativeElement) {
      this.overviewCard.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateProgramCard() {
    if (this.programCard?.nativeElement) {
      this.programCard.nativeElement.classList.add('fade-in-right');
    }
  }

  resetProgramCard() {
    if (this.programCard?.nativeElement) {
      this.programCard.nativeElement.classList.remove('fade-in-right');
    }
  }

  animatePlanTable() {
    if (this.planTable?.nativeElement) {
      this.planTable.nativeElement.classList.add('fade-in-up');
    }
  }

  resetPlanTable() {
    if (this.planTable?.nativeElement) {
      this.planTable.nativeElement.classList.remove('fade-in-up');
    }
  }

  animateInfoCard(card: HTMLElement, index: number) {
    // Primera card: fade-in-left, segunda: fade-in-up, tercera: fade-in-right
    if (index === 0) {
      card.classList.add('fade-in-left');
    } else if (index === 1) {
      card.classList.add('fade-in-up');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateGalleryItem(item: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      item.classList.add('fade-in-left');
    } else {
      item.classList.add('fade-in-right');
    }
  }

  animateCtaCard() {
    if (this.ctaCard?.nativeElement) {
      this.ctaCard.nativeElement.classList.add('fade-in-up');
    }
  }

  resetCtaCard() {
    if (this.ctaCard?.nativeElement) {
      this.ctaCard.nativeElement.classList.remove('fade-in-up');
    }
  }
}
