import { Component, OnInit, OnDestroy, ViewChildren, ElementRef, AfterViewInit, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-infraestructura',
  imports: [CommonModule],
  templateUrl: './infraestructura.html',
  styleUrl: './infraestructura.css',
})
export class Infraestructura implements OnInit, OnDestroy, AfterViewInit {
  @ViewChildren('zoneCard') zoneCards!: QueryList<ElementRef>;

  private zonesObserver: IntersectionObserver | null = null;
  private isScrollingDown = true;
  private lastScrollY = 0;
  private animatedZones = new Set<number>();

  ngOnInit() {
    if (typeof window !== 'undefined') {
      this.lastScrollY = window.scrollY;
    }
  }

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      this.setupScrollAnimations();
    }
  }

  ngOnDestroy() {
    if (this.zonesObserver) {
      this.zonesObserver.disconnect();
    }
  }

  setupScrollAnimations() {
    if (typeof window === 'undefined') {
      return;
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      this.isScrollingDown = currentScrollY >= this.lastScrollY;
      this.lastScrollY = currentScrollY;

      if (!this.isScrollingDown) {
        this.zoneCards.forEach((card, index) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0 && this.animatedZones.has(index)) {
            this.animatedZones.delete(index);
            const zoneContent = card.nativeElement.querySelector('.zone-content');
            if (zoneContent) {
              zoneContent.classList.remove('fade-in-left', 'fade-in-right');
            }
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    this.zonesObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (this.isScrollingDown || !this.animatedZones.has(parseInt(entry.target.getAttribute('data-index') || '0')))) {
            const zoneIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (!this.animatedZones.has(zoneIndex)) {
              const zoneContent = entry.target.querySelector('.zone-content') as HTMLElement;
              if (zoneContent) {
                if (zoneIndex % 2 === 0) {
                  zoneContent.classList.add('fade-in-left');
                } else {
                  zoneContent.classList.add('fade-in-right');
                }
                this.animatedZones.add(zoneIndex);
              }
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '50px 0px 0px 0px'
      }
    );

    this.zoneCards.changes.subscribe(() => {
      this.zoneCards.forEach((card) => {
        if (card.nativeElement && this.zonesObserver) {
          this.zonesObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.zoneCards.length > 0) {
      this.zoneCards.forEach((card) => {
        if (card.nativeElement && this.zonesObserver) {
          this.zonesObserver.observe(card.nativeElement);
        }
      });
    }
  }
}
