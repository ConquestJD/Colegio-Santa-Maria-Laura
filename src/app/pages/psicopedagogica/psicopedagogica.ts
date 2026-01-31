import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-psicopedagogica',
  imports: [RouterLink, CommonModule],
  templateUrl: './psicopedagogica.html',
  styleUrl: './psicopedagogica.css',
})
export class Psicopedagogica implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('misionText') misionText!: ElementRef;
  @ViewChild('misionImage') misionImage!: ElementRef;
  @ViewChildren('apoyoCard') apoyoCards!: QueryList<ElementRef>;
  @ViewChildren('servicioCard') servicioCards!: QueryList<ElementRef>;
  @ViewChild('compromisoText') compromisoText!: ElementRef;
  @ViewChild('compromisoImage') compromisoImage!: ElementRef;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private misionTextObserver: IntersectionObserver | null = null;
  private misionImageObserver: IntersectionObserver | null = null;
  private apoyoCardsObserver: IntersectionObserver | null = null;
  private servicioCardsObserver: IntersectionObserver | null = null;
  private compromisoTextObserver: IntersectionObserver | null = null;
  private compromisoImageObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedMisionText = false;
  private hasAnimatedMisionImage = false;
  private animatedApoyoCards = new Set<number>();
  private animatedServicioCards = new Set<number>();
  private hasAnimatedCompromisoText = false;
  private hasAnimatedCompromisoImage = false;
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
    if (this.misionTextObserver) {
      this.misionTextObserver.disconnect();
    }
    if (this.misionImageObserver) {
      this.misionImageObserver.disconnect();
    }
    if (this.apoyoCardsObserver) {
      this.apoyoCardsObserver.disconnect();
    }
    if (this.servicioCardsObserver) {
      this.servicioCardsObserver.disconnect();
    }
    if (this.compromisoTextObserver) {
      this.compromisoTextObserver.disconnect();
    }
    if (this.compromisoImageObserver) {
      this.compromisoImageObserver.disconnect();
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
        const misionTextRect = this.misionText?.nativeElement?.getBoundingClientRect();
        const misionImageRect = this.misionImage?.nativeElement?.getBoundingClientRect();
        
        if (misionTextRect && misionTextRect.bottom < 0) {
          this.hasAnimatedMisionText = false;
          this.resetMisionText();
        }
        if (misionImageRect && misionImageRect.bottom < 0) {
          this.hasAnimatedMisionImage = false;
          this.resetMisionImage();
        }

        this.apoyoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedApoyoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        this.servicioCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedServicioCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        const compromisoTextRect = this.compromisoText?.nativeElement?.getBoundingClientRect();
        const compromisoImageRect = this.compromisoImage?.nativeElement?.getBoundingClientRect();
        if (compromisoTextRect && compromisoTextRect.bottom < 0) {
          this.hasAnimatedCompromisoText = false;
          this.resetCompromisoText();
        }
        if (compromisoImageRect && compromisoImageRect.bottom < 0) {
          this.hasAnimatedCompromisoImage = false;
          this.resetCompromisoImage();
        }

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

    // Observer para mision section
    this.misionTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedMisionText) {
              if (!this.hasAnimatedMisionText && entry.target === this.misionText?.nativeElement) {
                this.animateMisionText();
                this.hasAnimatedMisionText = true;
              }
              if (!this.hasAnimatedMisionImage && entry.target === this.misionImage?.nativeElement) {
                this.animateMisionImage();
                this.hasAnimatedMisionImage = true;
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

    if (this.misionText?.nativeElement) {
      this.misionTextObserver.observe(this.misionText.nativeElement);
    }
    if (this.misionImage?.nativeElement) {
      this.misionTextObserver.observe(this.misionImage.nativeElement);
    }

    // Observer para apoyo cards
    this.apoyoCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedApoyoCards.has(cardIndex)) {
              if (!this.animatedApoyoCards.has(cardIndex)) {
                this.animateApoyoCard(entry.target as HTMLElement, cardIndex);
                this.animatedApoyoCards.add(cardIndex);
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

    this.apoyoCards.changes.subscribe(() => {
      this.apoyoCards.forEach((card) => {
        if (card.nativeElement && this.apoyoCardsObserver) {
          this.apoyoCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.apoyoCards.length > 0) {
      this.apoyoCards.forEach((card) => {
        if (card.nativeElement && this.apoyoCardsObserver) {
          this.apoyoCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para servicio cards
    this.servicioCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedServicioCards.has(cardIndex)) {
              if (!this.animatedServicioCards.has(cardIndex)) {
                this.animateServicioCard(entry.target as HTMLElement, cardIndex);
                this.animatedServicioCards.add(cardIndex);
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

    this.servicioCards.changes.subscribe(() => {
      this.servicioCards.forEach((card) => {
        if (card.nativeElement && this.servicioCardsObserver) {
          this.servicioCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.servicioCards.length > 0) {
      this.servicioCards.forEach((card) => {
        if (card.nativeElement && this.servicioCardsObserver) {
          this.servicioCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para compromiso section
    this.compromisoTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedCompromisoText) {
              if (!this.hasAnimatedCompromisoText && entry.target === this.compromisoText?.nativeElement) {
                this.animateCompromisoText();
                this.hasAnimatedCompromisoText = true;
              }
              if (!this.hasAnimatedCompromisoImage && entry.target === this.compromisoImage?.nativeElement) {
                this.animateCompromisoImage();
                this.hasAnimatedCompromisoImage = true;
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

    if (this.compromisoText?.nativeElement) {
      this.compromisoTextObserver.observe(this.compromisoText.nativeElement);
    }
    if (this.compromisoImage?.nativeElement) {
      this.compromisoTextObserver.observe(this.compromisoImage.nativeElement);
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

  animateMisionText() {
    if (this.misionText?.nativeElement) {
      this.misionText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetMisionText() {
    if (this.misionText?.nativeElement) {
      this.misionText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateMisionImage() {
    if (this.misionImage?.nativeElement) {
      this.misionImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetMisionImage() {
    if (this.misionImage?.nativeElement) {
      this.misionImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateApoyoCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateServicioCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateCompromisoText() {
    if (this.compromisoText?.nativeElement) {
      this.compromisoText.nativeElement.classList.add('fade-in-right');
    }
  }

  resetCompromisoText() {
    if (this.compromisoText?.nativeElement) {
      this.compromisoText.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateCompromisoImage() {
    if (this.compromisoImage?.nativeElement) {
      this.compromisoImage.nativeElement.classList.add('fade-in-left');
    }
  }

  resetCompromisoImage() {
    if (this.compromisoImage?.nativeElement) {
      this.compromisoImage.nativeElement.classList.remove('fade-in-left');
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
