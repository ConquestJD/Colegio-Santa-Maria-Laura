import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-elementos-institucionales',
  imports: [CommonModule],
  templateUrl: './elementos-institucionales.html',
  styleUrl: './elementos-institucionales.css',
})
export class ElementosInstitucionales implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('insigniaText') insigniaText!: ElementRef;
  @ViewChild('insigniaImage') insigniaImage!: ElementRef;
  @ViewChild('logoVisual') logoVisual!: ElementRef;
  @ViewChildren('elementItem') elementItems!: QueryList<ElementRef>;
  @ViewChild('significadoContent') significadoContent!: ElementRef;

  private insigniaTextObserver: IntersectionObserver | null = null;
  private insigniaImageObserver: IntersectionObserver | null = null;
  private logoVisualObserver: IntersectionObserver | null = null;
  private elementItemsObserver: IntersectionObserver | null = null;
  private significadoObserver: IntersectionObserver | null = null;
  private hasAnimatedInsigniaText = false;
  private hasAnimatedInsigniaImage = false;
  private hasAnimatedLogoVisual = false;
  private animatedElementItems = new Set<number>();
  private hasAnimatedSignificado = false;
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
    if (this.insigniaTextObserver) {
      this.insigniaTextObserver.disconnect();
    }
    if (this.insigniaImageObserver) {
      this.insigniaImageObserver.disconnect();
    }
    if (this.logoVisualObserver) {
      this.logoVisualObserver.disconnect();
    }
    if (this.elementItemsObserver) {
      this.elementItemsObserver.disconnect();
    }
    if (this.significadoObserver) {
      this.significadoObserver.disconnect();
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
        const insigniaTextRect = this.insigniaText?.nativeElement?.getBoundingClientRect();
        const insigniaImageRect = this.insigniaImage?.nativeElement?.getBoundingClientRect();
        
        if (insigniaTextRect && insigniaTextRect.bottom < 0) {
          this.hasAnimatedInsigniaText = false;
          this.resetInsigniaText();
        }
        if (insigniaImageRect && insigniaImageRect.bottom < 0) {
          this.hasAnimatedInsigniaImage = false;
          this.resetInsigniaImage();
        }

        // Reset logo visual
        const logoVisualRect = this.logoVisual?.nativeElement?.getBoundingClientRect();
        if (logoVisualRect && logoVisualRect.bottom < 0) {
          this.hasAnimatedLogoVisual = false;
          this.resetLogoVisual();
        }

        // Reset element items
        this.elementItems.forEach((item) => {
          const itemRect = item.nativeElement?.getBoundingClientRect();
          if (itemRect && itemRect.bottom < 0) {
            const itemIndex = parseInt(item.nativeElement.getAttribute('data-index') || '0');
            this.animatedElementItems.delete(itemIndex);
            item.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        // Reset significado
        const significadoRect = this.significadoContent?.nativeElement?.getBoundingClientRect();
        if (significadoRect && significadoRect.bottom < 0) {
          this.hasAnimatedSignificado = false;
          this.resetSignificado();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para insignia text (fade-in-left)
    this.insigniaTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedInsigniaText) {
              if (!this.hasAnimatedInsigniaText) {
                this.animateInsigniaText();
                this.hasAnimatedInsigniaText = true;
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

    if (this.insigniaText?.nativeElement) {
      this.insigniaTextObserver.observe(this.insigniaText.nativeElement);
    }

    // Observer para insignia image (fade-in-right)
    this.insigniaImageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedInsigniaImage) {
              if (!this.hasAnimatedInsigniaImage) {
                this.animateInsigniaImage();
                this.hasAnimatedInsigniaImage = true;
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

    if (this.insigniaImage?.nativeElement) {
      this.insigniaImageObserver.observe(this.insigniaImage.nativeElement);
    }

    // Observer para logo visual (fade-in-up)
    this.logoVisualObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedLogoVisual) {
              if (!this.hasAnimatedLogoVisual) {
                this.animateLogoVisual();
                this.hasAnimatedLogoVisual = true;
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

    if (this.logoVisual?.nativeElement) {
      this.logoVisualObserver.observe(this.logoVisual.nativeElement);
    }

    // Observer para element items
    this.elementItemsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedElementItems.has(itemIndex)) {
              if (!this.animatedElementItems.has(itemIndex)) {
                this.animateElementItem(entry.target as HTMLElement, itemIndex);
                this.animatedElementItems.add(itemIndex);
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

    // Observar las element items después de que se rendericen
    this.elementItems.changes.subscribe(() => {
      this.elementItems.forEach((item) => {
        if (item.nativeElement && this.elementItemsObserver) {
          this.elementItemsObserver.observe(item.nativeElement);
        }
      });
    });

    // Observar las element items iniciales si ya están disponibles
    if (this.elementItems.length > 0) {
      this.elementItems.forEach((item) => {
        if (item.nativeElement && this.elementItemsObserver) {
          this.elementItemsObserver.observe(item.nativeElement);
        }
      });
    }

    // Observer para significado content (fade-in-up)
    this.significadoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedSignificado) {
              if (!this.hasAnimatedSignificado) {
                this.animateSignificado();
                this.hasAnimatedSignificado = true;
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

    if (this.significadoContent?.nativeElement) {
      this.significadoObserver.observe(this.significadoContent.nativeElement);
    }
  }

  animateInsigniaText() {
    if (this.insigniaText?.nativeElement) {
      this.insigniaText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetInsigniaText() {
    if (this.insigniaText?.nativeElement) {
      this.insigniaText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateInsigniaImage() {
    if (this.insigniaImage?.nativeElement) {
      this.insigniaImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetInsigniaImage() {
    if (this.insigniaImage?.nativeElement) {
      this.insigniaImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateLogoVisual() {
    if (this.logoVisual?.nativeElement) {
      this.logoVisual.nativeElement.classList.add('fade-in-up');
    }
  }

  resetLogoVisual() {
    if (this.logoVisual?.nativeElement) {
      this.logoVisual.nativeElement.classList.remove('fade-in-up');
    }
  }

  animateElementItem(item: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      item.classList.add('fade-in-left');
    } else {
      item.classList.add('fade-in-right');
    }
  }

  animateSignificado() {
    if (this.significadoContent?.nativeElement) {
      this.significadoContent.nativeElement.classList.add('fade-in-up');
    }
  }

  resetSignificado() {
    if (this.significadoContent?.nativeElement) {
      this.significadoContent.nativeElement.classList.remove('fade-in-up');
    }
  }
}
