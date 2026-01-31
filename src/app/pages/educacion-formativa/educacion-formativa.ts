import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-educacion-formativa',
  imports: [RouterLink, CommonModule],
  templateUrl: './educacion-formativa.html',
  styleUrl: './educacion-formativa.css',
})
export class EducacionFormativa implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('propuestaText') propuestaText!: ElementRef;
  @ViewChild('propuestaImage') propuestaImage!: ElementRef;
  @ViewChild('sistemaText') sistemaText!: ElementRef;
  @ViewChild('sistemaImage') sistemaImage!: ElementRef;
  @ViewChild('abpHero') abpHero!: ElementRef;
  @ViewChild('metodologiaText') metodologiaText!: ElementRef;
  @ViewChild('metodologiaGallery') metodologiaGallery!: ElementRef;
  @ViewChildren('caracteristicaCard') caracteristicaCards!: QueryList<ElementRef>;
  @ViewChildren('infoCard') infoCards!: QueryList<ElementRef>;
  @ViewChild('conveniosText') conveniosText!: ElementRef;
  @ViewChild('conveniosImage') conveniosImage!: ElementRef;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private propuestaTextObserver: IntersectionObserver | null = null;
  private propuestaImageObserver: IntersectionObserver | null = null;
  private sistemaTextObserver: IntersectionObserver | null = null;
  private sistemaImageObserver: IntersectionObserver | null = null;
  private abpHeroObserver: IntersectionObserver | null = null;
  private metodologiaTextObserver: IntersectionObserver | null = null;
  private metodologiaGalleryObserver: IntersectionObserver | null = null;
  private caracteristicaCardsObserver: IntersectionObserver | null = null;
  private infoCardsObserver: IntersectionObserver | null = null;
  private conveniosTextObserver: IntersectionObserver | null = null;
  private conveniosImageObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedPropuestaText = false;
  private hasAnimatedPropuestaImage = false;
  private hasAnimatedSistemaText = false;
  private hasAnimatedSistemaImage = false;
  private hasAnimatedAbpHero = false;
  private hasAnimatedMetodologiaText = false;
  private hasAnimatedMetodologiaGallery = false;
  private animatedCaracteristicaCards = new Set<number>();
  private animatedInfoCards = new Set<number>();
  private hasAnimatedConveniosText = false;
  private hasAnimatedConveniosImage = false;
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
    if (this.propuestaTextObserver) {
      this.propuestaTextObserver.disconnect();
    }
    if (this.propuestaImageObserver) {
      this.propuestaImageObserver.disconnect();
    }
    if (this.sistemaTextObserver) {
      this.sistemaTextObserver.disconnect();
    }
    if (this.sistemaImageObserver) {
      this.sistemaImageObserver.disconnect();
    }
    if (this.abpHeroObserver) {
      this.abpHeroObserver.disconnect();
    }
    if (this.metodologiaTextObserver) {
      this.metodologiaTextObserver.disconnect();
    }
    if (this.metodologiaGalleryObserver) {
      this.metodologiaGalleryObserver.disconnect();
    }
    if (this.caracteristicaCardsObserver) {
      this.caracteristicaCardsObserver.disconnect();
    }
    if (this.infoCardsObserver) {
      this.infoCardsObserver.disconnect();
    }
    if (this.conveniosTextObserver) {
      this.conveniosTextObserver.disconnect();
    }
    if (this.conveniosImageObserver) {
      this.conveniosImageObserver.disconnect();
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
        const propuestaTextRect = this.propuestaText?.nativeElement?.getBoundingClientRect();
        const propuestaImageRect = this.propuestaImage?.nativeElement?.getBoundingClientRect();
        
        if (propuestaTextRect && propuestaTextRect.bottom < 0) {
          this.hasAnimatedPropuestaText = false;
          this.resetPropuestaText();
        }
        if (propuestaImageRect && propuestaImageRect.bottom < 0) {
          this.hasAnimatedPropuestaImage = false;
          this.resetPropuestaImage();
        }

        // Reset sistema section
        const sistemaTextRect = this.sistemaText?.nativeElement?.getBoundingClientRect();
        const sistemaImageRect = this.sistemaImage?.nativeElement?.getBoundingClientRect();
        if (sistemaTextRect && sistemaTextRect.bottom < 0) {
          this.hasAnimatedSistemaText = false;
          this.resetSistemaText();
        }
        if (sistemaImageRect && sistemaImageRect.bottom < 0) {
          this.hasAnimatedSistemaImage = false;
          this.resetSistemaImage();
        }

        // Reset abp hero
        const abpHeroRect = this.abpHero?.nativeElement?.getBoundingClientRect();
        if (abpHeroRect && abpHeroRect.bottom < 0) {
          this.hasAnimatedAbpHero = false;
          this.resetAbpHero();
        }

        // Reset metodologia section
        const metodologiaTextRect = this.metodologiaText?.nativeElement?.getBoundingClientRect();
        const metodologiaGalleryRect = this.metodologiaGallery?.nativeElement?.getBoundingClientRect();
        if (metodologiaTextRect && metodologiaTextRect.bottom < 0) {
          this.hasAnimatedMetodologiaText = false;
          this.resetMetodologiaText();
        }
        if (metodologiaGalleryRect && metodologiaGalleryRect.bottom < 0) {
          this.hasAnimatedMetodologiaGallery = false;
          this.resetMetodologiaGallery();
        }

        // Reset caracteristica cards
        this.caracteristicaCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedCaracteristicaCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        // Reset info cards
        this.infoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedInfoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        // Reset convenios section
        const conveniosTextRect = this.conveniosText?.nativeElement?.getBoundingClientRect();
        const conveniosImageRect = this.conveniosImage?.nativeElement?.getBoundingClientRect();
        if (conveniosTextRect && conveniosTextRect.bottom < 0) {
          this.hasAnimatedConveniosText = false;
          this.resetConveniosText();
        }
        if (conveniosImageRect && conveniosImageRect.bottom < 0) {
          this.hasAnimatedConveniosImage = false;
          this.resetConveniosImage();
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

    // Observer para propuesta section
    this.propuestaTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedPropuestaText) {
              if (!this.hasAnimatedPropuestaText && entry.target === this.propuestaText?.nativeElement) {
                this.animatePropuestaText();
                this.hasAnimatedPropuestaText = true;
              }
              if (!this.hasAnimatedPropuestaImage && entry.target === this.propuestaImage?.nativeElement) {
                this.animatePropuestaImage();
                this.hasAnimatedPropuestaImage = true;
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

    if (this.propuestaText?.nativeElement) {
      this.propuestaTextObserver.observe(this.propuestaText.nativeElement);
    }
    if (this.propuestaImage?.nativeElement) {
      this.propuestaTextObserver.observe(this.propuestaImage.nativeElement);
    }

    // Observer para sistema educativo section
    this.sistemaTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedSistemaText) {
              if (!this.hasAnimatedSistemaText && entry.target === this.sistemaText?.nativeElement) {
                this.animateSistemaText();
                this.hasAnimatedSistemaText = true;
              }
              if (!this.hasAnimatedSistemaImage && entry.target === this.sistemaImage?.nativeElement) {
                this.animateSistemaImage();
                this.hasAnimatedSistemaImage = true;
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

    if (this.sistemaText?.nativeElement) {
      this.sistemaTextObserver.observe(this.sistemaText.nativeElement);
    }
    if (this.sistemaImage?.nativeElement) {
      this.sistemaTextObserver.observe(this.sistemaImage.nativeElement);
    }

    // Observer para abp hero (fade-in-up)
    this.abpHeroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedAbpHero) {
              if (!this.hasAnimatedAbpHero) {
                this.animateAbpHero();
                this.hasAnimatedAbpHero = true;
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

    if (this.abpHero?.nativeElement) {
      this.abpHeroObserver.observe(this.abpHero.nativeElement);
    }

    // Observer para metodologia section
    this.metodologiaTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedMetodologiaText) {
              if (!this.hasAnimatedMetodologiaText && entry.target === this.metodologiaText?.nativeElement) {
                this.animateMetodologiaText();
                this.hasAnimatedMetodologiaText = true;
              }
              if (!this.hasAnimatedMetodologiaGallery && entry.target === this.metodologiaGallery?.nativeElement) {
                this.animateMetodologiaGallery();
                this.hasAnimatedMetodologiaGallery = true;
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

    if (this.metodologiaText?.nativeElement) {
      this.metodologiaTextObserver.observe(this.metodologiaText.nativeElement);
    }
    if (this.metodologiaGallery?.nativeElement) {
      this.metodologiaTextObserver.observe(this.metodologiaGallery.nativeElement);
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

    this.infoCards.changes.subscribe(() => {
      this.infoCards.forEach((card) => {
        if (card.nativeElement && this.infoCardsObserver) {
          this.infoCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.infoCards.length > 0) {
      this.infoCards.forEach((card) => {
        if (card.nativeElement && this.infoCardsObserver) {
          this.infoCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para convenios section
    this.conveniosTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedConveniosText) {
              if (!this.hasAnimatedConveniosText && entry.target === this.conveniosText?.nativeElement) {
                this.animateConveniosText();
                this.hasAnimatedConveniosText = true;
              }
              if (!this.hasAnimatedConveniosImage && entry.target === this.conveniosImage?.nativeElement) {
                this.animateConveniosImage();
                this.hasAnimatedConveniosImage = true;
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

    if (this.conveniosText?.nativeElement) {
      this.conveniosTextObserver.observe(this.conveniosText.nativeElement);
    }
    if (this.conveniosImage?.nativeElement) {
      this.conveniosTextObserver.observe(this.conveniosImage.nativeElement);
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

  animatePropuestaText() {
    if (this.propuestaText?.nativeElement) {
      this.propuestaText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetPropuestaText() {
    if (this.propuestaText?.nativeElement) {
      this.propuestaText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animatePropuestaImage() {
    if (this.propuestaImage?.nativeElement) {
      this.propuestaImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetPropuestaImage() {
    if (this.propuestaImage?.nativeElement) {
      this.propuestaImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateSistemaText() {
    if (this.sistemaText?.nativeElement) {
      this.sistemaText.nativeElement.classList.add('fade-in-right');
    }
  }

  resetSistemaText() {
    if (this.sistemaText?.nativeElement) {
      this.sistemaText.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateSistemaImage() {
    if (this.sistemaImage?.nativeElement) {
      this.sistemaImage.nativeElement.classList.add('fade-in-left');
    }
  }

  resetSistemaImage() {
    if (this.sistemaImage?.nativeElement) {
      this.sistemaImage.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateAbpHero() {
    if (this.abpHero?.nativeElement) {
      this.abpHero.nativeElement.classList.add('fade-in-up');
    }
  }

  resetAbpHero() {
    if (this.abpHero?.nativeElement) {
      this.abpHero.nativeElement.classList.remove('fade-in-up');
    }
  }

  animateMetodologiaText() {
    if (this.metodologiaText?.nativeElement) {
      this.metodologiaText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetMetodologiaText() {
    if (this.metodologiaText?.nativeElement) {
      this.metodologiaText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateMetodologiaGallery() {
    if (this.metodologiaGallery?.nativeElement) {
      this.metodologiaGallery.nativeElement.classList.add('fade-in-right');
    }
  }

  resetMetodologiaGallery() {
    if (this.metodologiaGallery?.nativeElement) {
      this.metodologiaGallery.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateCaracteristicaCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateInfoCard(card: HTMLElement, index: number) {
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

  animateConveniosText() {
    if (this.conveniosText?.nativeElement) {
      this.conveniosText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetConveniosText() {
    if (this.conveniosText?.nativeElement) {
      this.conveniosText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateConveniosImage() {
    if (this.conveniosImage?.nativeElement) {
      this.conveniosImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetConveniosImage() {
    if (this.conveniosImage?.nativeElement) {
      this.conveniosImage.nativeElement.classList.remove('fade-in-right');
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
