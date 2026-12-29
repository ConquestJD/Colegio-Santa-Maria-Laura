import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Infraestructura } from './infraestructura';

describe('Infraestructura', () => {
  let fixture: ComponentFixture<Infraestructura>;
  let host: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(Infraestructura);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('el índice del recorrido lleva a todos los ambientes', () => {
    const ambientes = [...host.querySelectorAll('.rec__escena')].map((e) => `/infraestructura#${e.id}`);
    const enlaces = [...host.querySelectorAll('.rec__indice a')].map((a) => a.getAttribute('href'));
    expect(ambientes.length).toBe(10);
    expect(enlaces).toEqual(ambientes);
    expect(host.querySelectorAll('.rec__indice [aria-current]').length).toBe(1);
  });

  it('cada ambiente tiene título, texto y una foto descrita', () => {
    host.querySelectorAll('.rec__escena').forEach((e) => {
      expect(e.querySelector('h1, h2')?.textContent?.trim()).toBeTruthy();
      expect(e.querySelector('.rec__p')?.textContent?.trim()).toBeTruthy();
      expect(e.querySelector('img')?.getAttribute('alt')).toBeTruthy();
    });
    expect(host.querySelectorAll('h1').length).toBe(1);
  });
});
