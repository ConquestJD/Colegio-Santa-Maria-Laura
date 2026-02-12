import {
  Component,
  Input,
  AfterViewInit,
  OnDestroy,
  ViewChildren,
  QueryList,
  ElementRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink } from '@angular/router';

export interface ExperienciaItem {
  image: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-experiencia-grid',
  imports: [RouterLink],
  templateUrl: './experiencia-grid.html',
  styleUrl: './experiencia-grid.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienciaGrid implements AfterViewInit, OnDestroy {
  @Input() items: ExperienciaItem[] = [];
  @ViewChildren('card') cards!: QueryList<ElementRef>;

  private observer: IntersectionObserver | null = null;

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

  private observeCards() {
    this.cards.forEach((c, i) => {
      c.nativeElement.style.setProperty('--delay', `${i * 120}ms`);
      this.observer?.observe(c.nativeElement);
    });
  }
}
