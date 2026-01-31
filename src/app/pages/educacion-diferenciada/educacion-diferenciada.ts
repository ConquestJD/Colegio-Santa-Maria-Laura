import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-educacion-diferenciada',
  imports: [RouterLink, CommonModule],
  templateUrl: './educacion-diferenciada.html',
  styleUrl: './educacion-diferenciada.css',
})
export class EducacionDiferenciada implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('educacionDiferenciadaText') educacionDiferenciadaText!: ElementRef;
  @ViewChild('educacionDiferenciadaImage') educacionDiferenciadaImage!: ElementRef;
  @ViewChild('atencionText') atencionText!: ElementRef;
  @ViewChild('atencionImage') atencionImage!: ElementRef;
  @ViewChildren('caracteristicaCard') caracteristicaCards!: QueryList<ElementRef>;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private educacionDiferenciadaTextObserver: IntersectionObserver | null = null;
  private educacionDiferenciadaImageObserver: IntersectionObserver | null = null;
  private atencionTextObserver: IntersectionObserver | null = null;
  private atencionImageObserver: IntersectionObserver | null = null;
  private caracteristicaCardsObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedEducacionDiferenciadaText = false;
  private hasAnimatedEducacionDiferenciadaImage = false;
  private hasAnimatedAtencionText = false;
  private hasAnimatedAtencionImage = false;
  private animatedCaracteristicaCards = new Set<number>();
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
    if (this.educacionDiferenciadaTextObserver) {
      this.educacionDiferenciadaTextObserver.disconnect();
    }
    if (this.educacionDiferenciadaImageObserver) {
      this.educacionDiferenciadaImageObserver.disconnect();
    }
    if (this.atencionTextObserver) {
      this.atencionTextObserver.disconnect();
    }
    if (this.atencionImageObserver) {
      this.atencionImageObserver.disconnect();
    }
    if (this.caracteristicaCardsObserver) {
      this.caracteristicaCardsObserver.disconnect();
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
        const educacionDiferenciadaTextRect = this.educacionDiferenciadaText?.nativeElement?.getBoundingClientRect();
        const educacionDiferenciadaImageRect = this.educacionDiferenciadaImage?.nativeElement?.getBoundingClientRect();
        
        if (educacionDiferenciadaTextRect && educacionDiferenciadaTextRect.bottom < 0) {
          this.hasAnimatedEducacionDiferenciadaText = false;
          this.resetEducacionDiferenciadaText();
        }
        if (educacionDiferenciadaImageRect && educacionDiferenciadaImageRect.bottom < 0) {
          this.hasAnimatedEducacionDiferenciadaImage = false;
          this.resetEducacionDiferenciadaImage();
        }

        const atencionTextRect = this.atencionText?.nativeElement?.getBoundingClientRect();
        const atencionImageRect = this.atencionImage?.nativeElement?.getBoundingClientRect();
        if (atencionTextRect && atencionTextRect.bottom < 0) {
          this.hasAnimatedAtencionText = false;
          this.resetAtencionText();
        }
        if (atencionImageRect && atencionImageRect.bottom < 0) {
          this.hasAnimatedAtencionImage = false;
          this.resetAtencionImage();
        }

        this.caracteristicaCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedCaracteristicaCards.delete(cardIndex);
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

    // Observer para educacion diferenciada section
    this.educacionDiferenciadaTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedEducacionDiferenciadaText) {
              if (!this.hasAnimatedEducacionDiferenciadaText && entry.target === this.educacionDiferenciadaText?.nativeElement) {
                this.animateEducacionDiferenciadaText();
                this.hasAnimatedEducacionDiferenciadaText = true;
              }
              if (!this.hasAnimatedEducacionDiferenciadaImage && entry.target === this.educacionDiferenciadaImage?.nativeElement) {
                this.animateEducacionDiferenciadaImage();
                this.hasAnimatedEducacionDiferenciadaImage = true;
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

    if (this.educacionDiferenciadaText?.nativeElement) {
      this.educacionDiferenciadaTextObserver.observe(this.educacionDiferenciadaText.nativeElement);
    }
    if (this.educacionDiferenciadaImage?.nativeElement) {
      this.educacionDiferenciadaTextObserver.observe(this.educacionDiferenciadaImage.nativeElement);
    }

    // Observer para atencion section
    this.atencionTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedAtencionText) {
              if (!this.hasAnimatedAtencionText && entry.target === this.atencionText?.nativeElement) {
                this.animateAtencionText();
                this.hasAnimatedAtencionText = true;
              }
              if (!this.hasAnimatedAtencionImage && entry.target === this.atencionImage?.nativeElement) {
                this.animateAtencionImage();
                this.hasAnimatedAtencionImage = true;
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

    if (this.atencionText?.nativeElement) {
      this.atencionTextObserver.observe(this.atencionText.nativeElement);
    }
    if (this.atencionImage?.nativeElement) {
      this.atencionTextObserver.observe(this.atencionImage.nativeElement);
    }

    // Observer para caracteristica cards
    this.caracteristicaCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedCaracteristicaCards.has(cardIndex)) {
              if (!this.animatedCaracteristicaCards.has(cardIndex)) {
                this.animateCaracteristicaCard(entry.target as HTMLElement, cardIndex);
                this.animatedCaracteristicaCards.add(cardIndex);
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

    this.caracteristicaCards.changes.subscribe(() => {
      this.caracteristicaCards.forEach((card) => {
        if (card.nativeElement && this.caracteristicaCardsObserver) {
          this.caracteristicaCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.caracteristicaCards.length > 0) {
      this.caracteristicaCards.forEach((card) => {
        if (card.nativeElement && this.caracteristicaCardsObserver) {
          this.caracteristicaCardsObserver.observe(card.nativeElement);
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

  animateEducacionDiferenciadaText() {
    if (this.educacionDiferenciadaText?.nativeElement) {
      this.educacionDiferenciadaText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetEducacionDiferenciadaText() {
    if (this.educacionDiferenciadaText?.nativeElement) {
      this.educacionDiferenciadaText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateEducacionDiferenciadaImage() {
    if (this.educacionDiferenciadaImage?.nativeElement) {
      this.educacionDiferenciadaImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetEducacionDiferenciadaImage() {
    if (this.educacionDiferenciadaImage?.nativeElement) {
      this.educacionDiferenciadaImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateAtencionText() {
    if (this.atencionText?.nativeElement) {
      this.atencionText.nativeElement.classList.add('fade-in-right');
    }
  }

  resetAtencionText() {
    if (this.atencionText?.nativeElement) {
      this.atencionText.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateAtencionImage() {
    if (this.atencionImage?.nativeElement) {
      this.atencionImage.nativeElement.classList.add('fade-in-left');
    }
  }

  resetAtencionImage() {
    if (this.atencionImage?.nativeElement) {
      this.atencionImage.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateCaracteristicaCard(card: HTMLElement, index: number) {
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateGalleryItem(item: HTMLElement, index: number) {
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
