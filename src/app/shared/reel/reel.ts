import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

/** Video vertical, como los que el colegio publica en sus redes. */
export interface VideoVertical {
  titulo: string;
  detalle: string;
  /** Ruta sin extensión: el video (.mp4), su portada (.webp) y sus subtítulos (.vtt) se llaman igual. */
  ruta: string;
  /** Qué se ve en la portada. */
  alt: string;
}

/**
 * Muestra solo la portada. El video, que pesa varios megas, se descarga cuando alguien pide verlo.
 */
@Component({
  selector: 'app-reel',
  templateUrl: './reel.html',
  styleUrl: './reel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-abierto]': 'abierto()' },
})
export class Reel {
  readonly video = input.required<VideoVertical>();
  readonly abierto = signal(false);

  private readonly documento = inject(DOCUMENT);
  private readonly reproductor = viewChild<ElementRef<HTMLVideoElement>>('reproductor');

  constructor() {
    effect(() => {
      const video = this.reproductor()?.nativeElement;
      if (!video) return;
      // El botón acaba de desaparecer: el foco pasa a los controles del video.
      video.focus({ preventScroll: true });
      // Si el navegador no deja empezar solo, quedan los controles.
      video.play?.()?.catch(() => {});
    });
  }

  /** Que no suenen dos videos a la vez. */
  pausarOtros(): void {
    const actual = this.reproductor()?.nativeElement;
    this.documento.querySelectorAll<HTMLVideoElement>('app-reel video').forEach((video) => {
      if (video !== actual) video.pause();
    });
  }
}
