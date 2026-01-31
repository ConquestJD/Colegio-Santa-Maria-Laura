import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-comedor',
  imports: [RouterLink, CommonModule],
  templateUrl: './comedor.html',
  styleUrl: './comedor.css',
})
export class Comedor implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('introduccionText') introduccionText!: ElementRef;
  @ViewChild('introduccionImage') introduccionImage!: ElementRef;
  @ViewChildren('compromisoCard') compromisoCards!: QueryList<ElementRef>;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private introduccionTextObserver: IntersectionObserver | null = null;
  private introduccionImageObserver: IntersectionObserver | null = null;
  private compromisoCardsObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedIntroduccionText = false;
  private hasAnimatedIntroduccionImage = false;
  private animatedCompromisoCards = new Set<number>();
  private animatedGalleryItems = new Set<number>();
  private hasAnimatedCtaCard = false;
  private lastScrollY = 0;
  private isScrollingDown = true;

  ngOnInit() {}

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      this.setupScrollAnimations();
    }
  }

  ngOnDestroy() {
    if (this.introduccionTextObserver) {
      this.introduccionTextObserver.disconnect();
    }
    if (this.introduccionImageObserver) {
      this.introduccionImageObserver.disconnect();
    }
    if (this.compromisoCardsObserver) {
      this.compromisoCardsObserver.disconnect();
    }
    if (this.galleryItemsObserver) {
      this.galleryItemsObserver.disconnect();
    }
    if (this.ctaCardObserver) {
      this.ctaCardObserver.disconnect();
    }
  }

  setupScrollAnimations() {
    if (typeof window === 'undefined') {
      return;
    }

    this.lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      this.isScrollingDown = currentScrollY >= this.lastScrollY;
      this.lastScrollY = currentScrollY;

      if (!this.isScrollingDown) {
        const introduccionTextRect = this.introduccionText?.nativeElement?.getBoundingClientRect();
        const introduccionImageRect = this.introduccionImage?.nativeElement?.getBoundingClientRect();
        
        if (introduccionTextRect && introduccionTextRect.bottom < 0) {
          this.hasAnimatedIntroduccionText = false;
          this.resetIntroduccionText();
        }
        if (introduccionImageRect && introduccionImageRect.bottom < 0) {
          this.hasAnimatedIntroduccionImage = false;
          this.resetIntroduccionImage();
        }

        this.compromisoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedCompromisoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        this.galleryItems.forEach((item) => {
          const itemRect = item.nativeElement?.getBoundingClientRect();
          if (itemRect && itemRect.bottom < 0) {
            const itemIndex = parseInt(item.nativeElement.getAttribute('data-index') || '0');
            this.animatedGalleryItems.delete(itemIndex);
            item.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        const ctaCardRect = this.ctaCard?.nativeElement?.getBoundingClientRect();
        if (ctaCardRect && ctaCardRect.bottom < 0) {
          this.hasAnimatedCtaCard = false;
          this.resetCtaCard();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para introduccion section
    this.introduccionTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedIntroduccionText) {
              if (!this.hasAnimatedIntroduccionText && entry.target === this.introduccionText?.nativeElement) {
                this.animateIntroduccionText();
                this.hasAnimatedIntroduccionText = true;
              }
              if (!this.hasAnimatedIntroduccionImage && entry.target === this.introduccionImage?.nativeElement) {
                this.animateIntroduccionImage();
                this.hasAnimatedIntroduccionImage = true;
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

    if (this.introduccionText?.nativeElement) {
      this.introduccionTextObserver.observe(this.introduccionText.nativeElement);
    }
    if (this.introduccionImage?.nativeElement) {
      this.introduccionTextObserver.observe(this.introduccionImage.nativeElement);
    }

    // Observer para compromiso cards
    this.compromisoCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedCompromisoCards.has(cardIndex)) {
              if (!this.animatedCompromisoCards.has(cardIndex)) {
                this.animateCompromisoCard(entry.target as HTMLElement, cardIndex);
                this.animatedCompromisoCards.add(cardIndex);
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

    this.compromisoCards.changes.subscribe(() => {
      this.compromisoCards.forEach((card) => {
        if (card.nativeElement && this.compromisoCardsObserver) {
          this.compromisoCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.compromisoCards.length > 0) {
      this.compromisoCards.forEach((card) => {
        if (card.nativeElement && this.compromisoCardsObserver) {
          this.compromisoCardsObserver.observe(card.nativeElement);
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

    this.galleryItems.changes.subscribe(() => {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    });

    if (this.galleryItems.length > 0) {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    }

    // Observer para cta card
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

  animateIntroduccionText() {
    if (this.introduccionText?.nativeElement) {
      this.introduccionText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetIntroduccionText() {
    if (this.introduccionText?.nativeElement) {
      this.introduccionText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateIntroduccionImage() {
    if (this.introduccionImage?.nativeElement) {
      this.introduccionImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetIntroduccionImage() {
    if (this.introduccionImage?.nativeElement) {
      this.introduccionImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateCompromisoCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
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
