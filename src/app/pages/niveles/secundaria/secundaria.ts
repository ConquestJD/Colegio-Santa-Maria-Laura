import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-secundaria',
  imports: [RouterLink, CommonModule],
  templateUrl: './secundaria.html',
  styleUrl: './secundaria.css',
})
export class Secundaria implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('overviewCard') overviewCard!: ElementRef;
  @ViewChild('pillarsCard') pillarsCard!: ElementRef;
  @ViewChild('planTable') planTable!: ElementRef;
  @ViewChild('planNote') planNote!: ElementRef;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private overviewCardObserver: IntersectionObserver | null = null;
  private pillarsCardObserver: IntersectionObserver | null = null;
  private planTableObserver: IntersectionObserver | null = null;
  private planNoteObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedOverviewCard = false;
  private hasAnimatedPillarsCard = false;
  private hasAnimatedPlanTable = false;
  private hasAnimatedPlanNote = false;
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
    if (this.pillarsCardObserver) {
      this.pillarsCardObserver.disconnect();
    }
    if (this.planTableObserver) {
      this.planTableObserver.disconnect();
    }
    if (this.planNoteObserver) {
      this.planNoteObserver.disconnect();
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
        const pillarsCardRect = this.pillarsCard?.nativeElement?.getBoundingClientRect();
        
        if (overviewCardRect && overviewCardRect.bottom < 0) {
          this.hasAnimatedOverviewCard = false;
          this.resetOverviewCard();
        }
        if (pillarsCardRect && pillarsCardRect.bottom < 0) {
          this.hasAnimatedPillarsCard = false;
          this.resetPillarsCard();
        }

        // Reset plan table
        const planTableRect = this.planTable?.nativeElement?.getBoundingClientRect();
        if (planTableRect && planTableRect.bottom < 0) {
          this.hasAnimatedPlanTable = false;
          this.resetPlanTable();
        }

        // Reset plan note
        const planNoteRect = this.planNote?.nativeElement?.getBoundingClientRect();
        if (planNoteRect && planNoteRect.bottom < 0) {
          this.hasAnimatedPlanNote = false;
          this.resetPlanNote();
        }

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

    // Observer para pillars card (fade-in-right)
    this.pillarsCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedPillarsCard) {
              if (!this.hasAnimatedPillarsCard) {
                this.animatePillarsCard();
                this.hasAnimatedPillarsCard = true;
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

    if (this.pillarsCard?.nativeElement) {
      this.pillarsCardObserver.observe(this.pillarsCard.nativeElement);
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

    // Observer para plan note (fade-in-up)
    this.planNoteObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedPlanNote) {
              if (!this.hasAnimatedPlanNote) {
                this.animatePlanNote();
                this.hasAnimatedPlanNote = true;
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

    if (this.planNote?.nativeElement) {
      this.planNoteObserver.observe(this.planNote.nativeElement);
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

  animatePillarsCard() {
    if (this.pillarsCard?.nativeElement) {
      this.pillarsCard.nativeElement.classList.add('fade-in-right');
    }
  }

  resetPillarsCard() {
    if (this.pillarsCard?.nativeElement) {
      this.pillarsCard.nativeElement.classList.remove('fade-in-right');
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

  animatePlanNote() {
    if (this.planNote?.nativeElement) {
      this.planNote.nativeElement.classList.add('fade-in-up');
    }
  }

  resetPlanNote() {
    if (this.planNote?.nativeElement) {
      this.planNote.nativeElement.classList.remove('fade-in-up');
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
