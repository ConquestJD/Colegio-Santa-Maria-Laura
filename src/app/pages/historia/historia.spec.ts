import { ComponentFixture, TestBed } from '@angular/core/testing';
import { routes } from '../../app.routes';
import { BLOG_POSTS } from '../blog/data/blog-posts';
import { Historia } from './historia';

describe('Historia', () => {
  let fixture: ComponentFixture<Historia>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Historia);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('tiene un solo título principal y cada sección lleva nombre', () => {
    expect(host.querySelectorAll('h1').length).toBe(1);
    host.querySelectorAll('section').forEach((s) => {
      const id = s.getAttribute('aria-labelledby');
      expect(id ? host.querySelector('#' + id)?.textContent?.trim() : s.ariaLabel).toBeTruthy();
    });
  });

  it('muestra los tres hitos en orden, con su resolución', () => {
    const hitos = [...host.querySelectorAll('.hito')];
    expect(hitos.map((h) => h.querySelector('time')?.textContent)).toEqual(['1993', '1999', '2007']);
    hitos.forEach((h) => expect(h.textContent).toMatch(/Resolución Directoral Nº \d{4}-\d{4}-DREA/));
  });

  it('enlaza con páginas y noticias que existen', () => {
    const paginas = [...routes.map((r) => `/${r.path}`), ...BLOG_POSTS.map((p) => `/blog/${p.slug}`)];
    const enlaces = [...host.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href'));
    expect(enlaces).toContain('/admision');
    enlaces.forEach((href) => expect(paginas).toContain(href));
  });
});
