import { ComponentFixture, TestBed } from '@angular/core/testing';

import { routes } from '../../app.routes';
import { Admision } from '../admision/admision';
import { BLOG_POSTS } from '../blog/data/blog-posts';
import { Historia } from '../historia/historia';
import { Inicio } from './inicio';

describe('Inicio', () => {
  let component: Inicio;
  let fixture: ComponentFixture<Inicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Inicio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra los mismos años y resoluciones que la cronología de Historia', () => {
    const filas = [...fixture.nativeElement.querySelectorAll('.intro__milestone')].map(
      (li: HTMLElement) => ({
        anio: li.querySelector('time')?.textContent?.trim(),
        numero: li.querySelector('.intro__doc-number')?.textContent?.match(/\d{4}/)?.[0],
        texto: li.textContent,
      }),
    );
    const { timeline } = TestBed.createComponent(Historia).componentInstance;

    expect(filas.length).toBe(timeline.length);
    timeline.forEach((hito, i) => {
      expect(filas[i].anio).toBe(hito.year);
      expect(filas[i].numero).toBe(hito.resolution?.match(/\d{4}/)?.[0]);
      expect(filas[i].texto).toContain(hito.nivel);
    });
  });

  it('muestra los mismos pasos que la página de Admisión', () => {
    const pasos = [...fixture.nativeElement.querySelectorAll('.step__title')].map(
      (h: HTMLElement) => h.textContent?.trim(),
    );
    const { proceso } = TestBed.createComponent(Admision).componentInstance;

    expect(pasos).toEqual(proceso.map((p) => p.titulo));
  });

  it('enlaza las secciones con páginas que existen', () => {
    const enlaces = [
      ...fixture.nativeElement.querySelectorAll('.pilar a, .nivel a, .dif a, .respaldo a, .cierre a[href^="/"]'),
    ].map((a: HTMLAnchorElement) => a.getAttribute('href') ?? '');
    const paginas = [
      ...routes.map((r) => `/${r.path}`),
      ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
    ];

    expect(enlaces.length).toBe(13);
    enlaces.forEach((href) => expect(paginas).toContain(href));
  });
});
