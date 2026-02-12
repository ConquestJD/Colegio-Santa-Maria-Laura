import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  HostListener,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
  link: string;
}

@Component({
  selector: 'app-hero-carousel',
  imports: [RouterLink],
  templateUrl: './hero-carousel.html',
  styleUrl: './hero-carousel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCarousel implements OnInit, OnDestroy {
  @Input() slides: HeroSlide[] = [];

  currentSlide = 0;
  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private readonly INTERVAL = 6000;
  private cdr = inject(ChangeDetectorRef);

  /* ── Lifecycle ── */
  ngOnInit() {
    this.startAuto();
  }

  ngOnDestroy() {
    this.stopAuto();
  }

  /* ── Keyboard a11y ── */
  @HostListener('keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') { this.prev(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { this.next(); e.preventDefault(); }
  }

  /* ── Public API ── */
  next() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.cdr.markForCheck();
  }

  prev() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.cdr.markForCheck();
  }

  goTo(i: number) {
    this.currentSlide = i;
    this.restartAuto();
    this.cdr.markForCheck();
  }

  /* ── Auto-slide ── */
  private startAuto() {
    this.stopAuto();
    this.autoTimer = setInterval(() => {
      this.next();
    }, this.INTERVAL);
  }

  private stopAuto() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  private restartAuto() {
    this.stopAuto();
    this.startAuto();
  }
}
