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

@Component({
  selector: 'app-admission-bento',
  imports: [RouterLink],
  templateUrl: './admission-bento.html',
  styleUrl: './admission-bento.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionBento implements AfterViewInit, OnDestroy {
  @Input() deadline = '';

  @ViewChildren('animEl') animEls!: QueryList<ElementRef>;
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
      { threshold: 0.1, rootMargin: '40px' }
    );

    this.animEls.forEach((el) => this.observer?.observe(el.nativeElement));
    this.animEls.changes.subscribe(() =>
      this.animEls.forEach((el) => this.observer?.observe(el.nativeElement))
    );
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
