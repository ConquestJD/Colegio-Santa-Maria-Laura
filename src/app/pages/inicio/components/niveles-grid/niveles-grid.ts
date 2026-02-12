import {
  Component,
  Input,
  AfterViewInit,
  OnDestroy,
  ViewChildren,
  QueryList,
  ElementRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NivelEducativo {
  nombre: string;
  badge: string;
  image: string;
  descripcion: string;
  features: string[];
  link: string;
}

@Component({
  selector: 'app-niveles-grid',
  imports: [RouterLink],
  templateUrl: './niveles-grid.html',
  styleUrl: './niveles-grid.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NivelesGrid implements AfterViewInit, OnDestroy {
  @Input() niveles: NivelEducativo[] = [];

  hoveredIndex: number | null = null;
  expandedIndex: number | null = null;

  @ViewChildren('card') cards!: QueryList<ElementRef>;
  private observer: IntersectionObserver | null = null;
  private cdr = inject(ChangeDetectorRef);

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '40px' }
    );

    this.observeCards();
    this.cards.changes.subscribe(() => this.observeCards());
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  /* Hover (desktop flex expansion) */
  onEnter(i: number) {
    this.hoveredIndex = i;
    this.cdr.markForCheck();
  }

  onLeave() {
    this.hoveredIndex = null;
    this.cdr.markForCheck();
  }

  /* Toggle (mobile accordion + keyboard) */
  toggle(i: number) {
    this.expandedIndex = this.expandedIndex === i ? null : i;
    this.cdr.markForCheck();
  }

  private observeCards() {
    this.cards.forEach((c, i) => {
      c.nativeElement.style.setProperty('--delay', `${i * 120}ms`);
      this.observer?.observe(c.nativeElement);
    });
  }
}
