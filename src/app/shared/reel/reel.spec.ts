import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reel } from './reel';

describe('Reel', () => {
  let fixture: ComponentFixture<Reel>;
  let raiz: HTMLElement;
  let play: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    fixture = TestBed.createComponent(Reel);
    fixture.componentRef.setInput('video', {
      titulo: 'Tres razones',
      detalle: 'En 50 segundos.',
      ruta: '/assets/videos/tres-razones',
      alt: 'Dos alumnos en un sofá',
    });
    raiz = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => vi.restoreAllMocks());

  it('no descarga el video hasta que alguien lo pide', () => {
    expect(raiz.querySelector('video')).toBeNull();
    expect(raiz.querySelector('img')?.getAttribute('src')).toBe('/assets/videos/tres-razones.webp');
    expect(raiz.querySelector('button')?.textContent?.trim()).toBe('Ver el video: Tres razones');
  });

  it('al pedirlo lo reproduce, con controles y subtítulos', async () => {
    raiz.querySelector('button')!.click();
    await fixture.whenStable();

    const video = raiz.querySelector('video')!;
    expect(video.getAttribute('src')).toBe('/assets/videos/tres-razones.mp4');
    expect(video.controls).toBe(true);
    expect(video.querySelector('track')?.getAttribute('src')).toBe('/assets/videos/tres-razones.vtt');
    expect(raiz.querySelector('button')).toBeNull();
    expect(play).toHaveBeenCalledOnce();
  });

  it('pausa los demás videos al empezar uno', async () => {
    const otro = document.createElement('app-reel');
    const videoAjeno = otro.appendChild(document.createElement('video'));
    document.body.append(otro);
    const pausar = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

    raiz.querySelector('button')!.click();
    await fixture.whenStable();
    raiz.querySelector('video')!.dispatchEvent(new Event('play'));

    expect(pausar.mock.contexts).toEqual([videoAjeno]);
    otro.remove();
  });
});
