import {
  Component,
  OnDestroy,
  AfterViewInit,
  ViewChild,
  ElementRef,
  ChangeDetectionStrategy,
  PLATFORM_ID,
  inject,
  input,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ADMISION, VISITA_URL } from '../../../../shared/site-config';

/** Nivel educativo que se enlaza al pie del hero. */
export interface HeroNivel {
  nombre: string;
  rango: string;
  link: string;
}

/**
 * Tramo del video que se repite, en segundos. Fuera de él solo hay cartelas
 * blancas con el logo (0–2 s y 25,7 s–final), donde el texto no se leería.
 * Si se cambia el video, hay que ajustar estos valores.
 */
const TRAMO = { inicio: 2.1, fin: 25.4 } as const;
const VIDEO_URL = `https://res.cloudinary.com/dmagyxng3/video/upload/v1771272669/hero-video_tsqvzw.mp4#t=${TRAMO.inicio}`;
/** Lo que se espera al llegar desde otra página: lo que dura la animación del cambio. */
const ESPERA_MS = 700;

@Component({
  selector: 'app-hero-video',
  imports: [RouterLink],
  templateUrl: './hero-video.html',
  styleUrl: './hero-video.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroVideo implements AfterViewInit, OnDestroy {
  @ViewChild('bgVideo') videoRef!: ElementRef<HTMLVideoElement>;

  readonly niveles = input<readonly HeroNivel[]>([]);

  /** Vacío hasta que la página ha cargado, para que el video no le quite conexión a lo demás. */
  readonly videoSrc = signal<string | null>(null);
  readonly posterSrc = '/assets/inicio/hero/hero-lectura.webp';

  readonly admisionAnio = ADMISION.anio;
  readonly visitaUrl = VISITA_URL;

  readonly reproduciendo = signal(false);
  /** El visitante pausó el video: no se vuelve a reproducir solo. */
  private pausadoPorUsuario = false;

  private isBrowser: boolean;
  private inicioTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly alCargar = () => this.iniciar();
  private visibilityHandler: (() => void) | null = null;
  private firstInteractionHandler: ((event: Event) => void) | null = null;
  private canPlayHandler: (() => void) | null = null;
  private playingHandler: (() => void) | null = null;
  private bootstrapTimer: ReturnType<typeof setInterval> | null = null;
  private bootstrapTimeout: ReturnType<typeof setTimeout> | null = null;
  private reintentos: ReturnType<typeof setTimeout>[] = [];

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

    if (prefiereSinVideo()) return;
    if (document.readyState === 'complete') {
      this.inicioTimer = setTimeout(this.alCargar, ESPERA_MS);
    } else {
      window.addEventListener('load', this.alCargar, { once: true });
    }
  }

  /** Empieza a descargar el video y lo reproduce en cuanto se puede. */
  private iniciar(): void {
    const video = this.videoRef.nativeElement;
    this.videoSrc.set(VIDEO_URL);

    const tryPlay = () => {
      if (this.pausadoPorUsuario) return;
      video.play().catch(() => {});
    };

    // Primer intento inmediato + micro-reintentos (algunas veces metadata tarda).
    tryPlay();
    this.reintentos = [setTimeout(tryPlay, 120), setTimeout(tryPlay, 420)];

    // Reintentar cuando el video ya tiene buffer suficiente.
    this.canPlayHandler = () => tryPlay();
    video.addEventListener('loadeddata', this.canPlayHandler, { passive: true });
    video.addEventListener('canplay', this.canPlayHandler, { passive: true });

    // Fallback por política de autoplay: al primer gesto del usuario, reproducir.
    this.firstInteractionHandler = (event) => {
      // El botón de pausa ya decide por su cuenta.
      if (!(event.target as Element | null)?.closest?.('.hero-video__toggle')) tryPlay();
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

  /** Salta las cartelas con el logo del principio y del final. */
  mantenerTramo(): void {
    const video = this.videoRef.nativeElement;
    if (video.currentTime < TRAMO.inicio - 0.1 || video.currentTime >= TRAMO.fin) {
      video.currentTime = TRAMO.inicio;
    }
  }

  alternarVideo(): void {
    const video = this.videoRef.nativeElement;
    if (!this.videoSrc()) {
      this.cancelarInicio();
      this.iniciar();
      return;
    }
    this.pausadoPorUsuario = !video.paused;
    if (this.pausadoPorUsuario) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }

  ngOnDestroy() {
    this.cancelarInicio();
    const video = this.videoRef?.nativeElement;
    if (video && this.playingHandler) {
      video.removeEventListener('playing', this.playingHandler);
    }
    if (video && this.canPlayHandler) {
      video.removeEventListener('loadeddata', this.canPlayHandler);
      video.removeEventListener('canplay', this.canPlayHandler);
    }

    this.stopBootstrap();
    this.reintentos.forEach(clearTimeout);
    if (this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    this.removeFirstInteractionListeners();
  }

  private cancelarInicio(): void {
    if (this.inicioTimer) clearTimeout(this.inicioTimer);
    if (this.isBrowser) window.removeEventListener('load', this.alCargar);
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

/** Con menos movimiento o ahorro de datos se queda la foto y no se descarga nada. */
function prefiereSinVideo(): boolean {
  const conexion = (navigator as { connection?: { saveData?: boolean } }).connection;
  return conexion?.saveData === true || matchMedia('(prefers-reduced-motion: reduce)').matches;
}
