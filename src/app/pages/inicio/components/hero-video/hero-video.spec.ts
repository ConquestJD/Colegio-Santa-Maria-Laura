import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ADMISION } from '../../../../shared/site-config';
import { HeroVideo } from './hero-video';

describe('HeroVideo', () => {
  let fixture: ComponentFixture<HeroVideo>;
  let host: HTMLElement;
  let video: HTMLVideoElement;
  let pausado: boolean;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeroVideo);
    fixture.componentRef.setInput('niveles', [
      { nombre: 'Inicial', rango: '3 – 5 años', link: '/niveles/inicial' },
      { nombre: 'Primaria', rango: '6 – 11 años', link: '/niveles/primaria' },
    ]);
    host = fixture.nativeElement;
    video = host.querySelector('video')!;

    // jsdom no reproduce video: se simula su estado.
    pausado = false;
    Object.defineProperty(video, 'paused', { get: () => pausado });
    video.play = vi.fn(async () => {
      pausado = false;
      video.dispatchEvent(new Event('playing'));
    });
    video.pause = vi.fn(() => {
      pausado = true;
      video.dispatchEvent(new Event('pause'));
    });
    await fixture.whenStable();
  });

  afterEach(() => fixture.destroy());

  const boton = () => host.querySelector<HTMLButtonElement>('.hero-video__toggle')!;

  it('muestra un único h1 con el nombre del colegio y la ciudad', () => {
    const titulos = host.querySelectorAll('h1');
    expect(titulos.length).toBe(1);
    expect(titulos[0].textContent).toContain('Colegio Santa María Laura');
    expect(titulos[0].textContent).toContain('Abancay, Apurímac');
  });

  it('enlaza a la visita, a la admisión vigente y a cada nivel', () => {
    expect(host.querySelector('.hero-video__btn')?.getAttribute('href')).toContain('api.whatsapp.com');
    const admision = host.querySelector('.hero-video__link')!;
    expect(admision.getAttribute('href')).toBe('/admision');
    expect(admision.textContent).toContain(String(ADMISION.anio));
    const niveles = [...host.querySelectorAll('.hero-video__level')].map((a) => a.getAttribute('href'));
    expect(niveles).toEqual(['/niveles/inicial', '/niveles/primaria']);
  });

  it('salta las cartelas con el logo del principio y del final', () => {
    video.currentTime = 0;
    video.dispatchEvent(new Event('timeupdate'));
    expect(video.currentTime).toBeCloseTo(2.1);

    video.currentTime = 12;
    video.dispatchEvent(new Event('timeupdate'));
    expect(video.currentTime).toBe(12);

    video.currentTime = 25.5;
    video.dispatchEvent(new Event('timeupdate'));
    expect(video.currentTime).toBeCloseTo(2.1);
  });

  it('si el visitante pausa el video, no vuelve a reproducirse solo', async () => {
    expect(boton().getAttribute('aria-label')).toContain('Pausar');
    boton().click();
    await fixture.whenStable();
    expect(pausado).toBe(true);
    expect(boton().getAttribute('aria-label')).toContain('Reproducir');

    video.dispatchEvent(new Event('canplay'));
    window.dispatchEvent(new Event('pointerdown'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(pausado).toBe(true);

    boton().click();
    await fixture.whenStable();
    expect(pausado).toBe(false);
    expect(boton().getAttribute('aria-label')).toContain('Pausar');
  });

  it('al salir de la página deja de intentar reproducir el video', async () => {
    fixture.destroy();
    const llamadas = vi.mocked(video.play).mock.calls.length;
    await new Promise((listo) => setTimeout(listo, 600));
    expect(video.play).toHaveBeenCalledTimes(llamadas);
  });
});
