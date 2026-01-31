import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formacion-de-valores',
  imports: [RouterLink, CommonModule],
  templateUrl: './formacion-de-valores.html',
  styleUrl: './formacion-de-valores.css',
})
export class FormacionDeValores implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('perfilText') perfilText!: ElementRef;
  @ViewChild('perfilImage') perfilImage!: ElementRef;
  @ViewChildren('valorBentoCard') valorBentoCards!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private perfilTextObserver: IntersectionObserver | null = null;
  private perfilImageObserver: IntersectionObserver | null = null;
  private valorBentoCardsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedPerfilText = false;
  private hasAnimatedPerfilImage = false;
  private animatedValorBentoCards = new Set<number>();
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
    if (this.perfilTextObserver) {
      this.perfilTextObserver.disconnect();
    }
    if (this.perfilImageObserver) {
      this.perfilImageObserver.disconnect();
    }
    if (this.valorBentoCardsObserver) {
      this.valorBentoCardsObserver.disconnect();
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
        const perfilTextRect = this.perfilText?.nativeElement?.getBoundingClientRect();
        const perfilImageRect = this.perfilImage?.nativeElement?.getBoundingClientRect();
        
        if (perfilTextRect && perfilTextRect.bottom < 0) {
          this.hasAnimatedPerfilText = false;
          this.resetPerfilText();
        }
        if (perfilImageRect && perfilImageRect.bottom < 0) {
          this.hasAnimatedPerfilImage = false;
          this.resetPerfilImage();
        }

        this.valorBentoCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedValorBentoCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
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

    // Observer para perfil section
    this.perfilTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedPerfilText) {
              if (!this.hasAnimatedPerfilText && entry.target === this.perfilText?.nativeElement) {
                this.animatePerfilText();
                this.hasAnimatedPerfilText = true;
              }
              if (!this.hasAnimatedPerfilImage && entry.target === this.perfilImage?.nativeElement) {
                this.animatePerfilImage();
                this.hasAnimatedPerfilImage = true;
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

    if (this.perfilText?.nativeElement) {
      this.perfilTextObserver.observe(this.perfilText.nativeElement);
    }
    if (this.perfilImage?.nativeElement) {
      this.perfilTextObserver.observe(this.perfilImage.nativeElement);
    }

    // Observer para valor bento cards
    this.valorBentoCardsObserver = new IntersectionObserver(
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
        if (card.nativeElement && this.valorBentoCardsObserver) {
          this.valorBentoCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.valorBentoCards.length > 0) {
      this.valorBentoCards.forEach((card) => {
        if (card.nativeElement && this.valorBentoCardsObserver) {
          this.valorBentoCardsObserver.observe(card.nativeElement);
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

  animatePerfilText() {
    if (this.perfilText?.nativeElement) {
      this.perfilText.nativeElement.classList.add('fade-in-right');
    }
  }

  resetPerfilText() {
    if (this.perfilText?.nativeElement) {
      this.perfilText.nativeElement.classList.remove('fade-in-right');
    }
  }

  animatePerfilImage() {
    if (this.perfilImage?.nativeElement) {
      this.perfilImage.nativeElement.classList.add('fade-in-left');
    }
  }

  resetPerfilImage() {
    if (this.perfilImage?.nativeElement) {
      this.perfilImage.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateValorBentoCard(card: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-up para todos, con pequeñas variaciones en el timing
    card.classList.add('fade-in-up');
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
