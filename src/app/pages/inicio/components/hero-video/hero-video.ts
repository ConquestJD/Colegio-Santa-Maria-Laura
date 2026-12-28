import {
  Component,
  OnDestroy,
  AfterViewInit,
  ViewChild,
  ElementRef,
  ChangeDetectionStrategy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero-video',
  templateUrl: './hero-video.html',
  styleUrl: './hero-video.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroVideo implements AfterViewInit, OnDestroy {
  @ViewChild('bgVideo') videoRef!: ElementRef<HTMLVideoElement>;

  readonly videoSrc = 'https://res.cloudinary.com/dmagyxng3/video/upload/v1771272669/hero-video_tsqvzw.mp4';
  readonly posterSrc = '/assets/inicio/hero/hero-lectura.jpg';

  private isBrowser: boolean;
  private visibilityHandler: (() => void) | null = null;
  private firstInteractionHandler: (() => void) | null = null;
  private canPlayHandler: (() => void) | null = null;
  private playingHandler: (() => void) | null = null;
  private bootstrapTimer: ReturnType<typeof setInterval> | null = null;
  private bootstrapTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  }

  /* ── Lifecycle ── */

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    const video = this.videoRef?.nativeElement;
    if (!video) return;

    // En algunos navegadores el autoplay solo funciona si estas props
    // tambien estan seteadas por JS (ademas del HTML).
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    const tryPlay = () => {
      video.play().catch(() => {});
    };

    // Primer intento inmediato + micro-reintentos (algunas veces metadata tarda).
    tryPlay();
    setTimeout(tryPlay, 120);
    setTimeout(tryPlay, 420);

    // Reintentar cuando el video ya tiene buffer suficiente.
    this.canPlayHandler = () => tryPlay();
    video.addEventListener('loadeddata', this.canPlayHandler, { passive: true });
    video.addEventListener('canplay', this.canPlayHandler, { passive: true });

    // Fallback por política de autoplay: al primer gesto del usuario, reproducir.
    this.firstInteractionHandler = () => {
      tryPlay();
      this.removeFirstInteractionListeners();
    };
    window.addEventListener('pointerdown', this.firstInteractionHandler, { passive: true, capture: true });
    window.addEventListener('keydown', this.firstInteractionHandler, { passive: true, capture: true });

    // Bootstrap defensivo: intentar play durante los primeros segundos
    // hasta que realmente entre en estado "playing".
    this.playingHandler = () => this.stopBootstrap();
    video.addEventListener('playing', this.playingHandler, { passive: true });
    this.bootstrapTimer = setInterval(() => {
      if (!document.hidden && video.paused) {
        tryPlay();
      }
    }, 450);
    this.bootstrapTimeout = setTimeout(() => this.stopBootstrap(), 6000);

    // Page Visibility API — pause when tab is hidden
    this.visibilityHandler = () => {
      if (document.hidden) {
        video.pause();
      } else {
        tryPlay();
      }
    };
    document.addEventListener('visibilitychange', this.visibilityHandler);

  }

  ngOnDestroy() {
    const video = this.videoRef?.nativeElement;
    if (video && this.playingHandler) {
      video.removeEventListener('playing', this.playingHandler);
    }
    if (video && this.canPlayHandler) {
      video.removeEventListener('loadeddata', this.canPlayHandler);
      video.removeEventListener('canplay', this.canPlayHandler);
    }

    this.stopBootstrap();
    if (this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    this.removeFirstInteractionListeners();
  }

  private removeFirstInteractionListeners(): void {
    if (!this.firstInteractionHandler) return;
    const handler = this.firstInteractionHandler;
    this.firstInteractionHandler = null;
    window.removeEventListener('pointerdown', handler, true);
    window.removeEventListener('keydown', handler, true);
  }

  private stopBootstrap(): void {
    if (this.bootstrapTimer) {
      clearInterval(this.bootstrapTimer);
      this.bootstrapTimer = null;
    }
    if (this.bootstrapTimeout) {
      clearTimeout(this.bootstrapTimeout);
      this.bootstrapTimeout = null;
    }
  }
}
