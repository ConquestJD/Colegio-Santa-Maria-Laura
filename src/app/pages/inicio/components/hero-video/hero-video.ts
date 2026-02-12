import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ViewChild,
  ElementRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero-video',
  templateUrl: './hero-video.html',
  styleUrl: './hero-video.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroVideo implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('bgVideo') videoRef!: ElementRef<HTMLVideoElement>;

  readonly videoSrc = '/assets/inicio/hero/hero-video.mp4';
  readonly posterSrc = '/assets/inicio/hero/hero1.jpg';

  enableHeroVideo = false;

  private isBrowser: boolean;
  private observer: IntersectionObserver | null = null;
  private visibilityHandler: (() => void) | null = null;
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  }

  /* ── Lifecycle ── */

  ngOnInit() {
    if (!this.isBrowser) return;
    this.enableHeroVideo = this.shouldEnableVideo();
    this.cdr.markForCheck();
  }

  ngAfterViewInit() {
    if (!this.isBrowser || !this.enableHeroVideo) return;

    const video = this.videoRef?.nativeElement;
    if (!video) return;

    // Attempt autoplay (silent catch for browsers that block it)
    video.play().catch(() => {});

    // Page Visibility API — pause when tab is hidden
    this.visibilityHandler = () => {
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', this.visibilityHandler);

    // IntersectionObserver — pause when hero is off-screen
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!document.hidden) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    this.observer.observe(video);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    if (this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  /* ── Helpers ── */

  private shouldEnableVideo(): boolean {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    // Disable on small viewports to save bandwidth / battery
    if (window.innerWidth <= 768) return false;
    return true;
  }
}
