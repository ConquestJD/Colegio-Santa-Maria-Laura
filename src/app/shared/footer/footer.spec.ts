import { ComponentFixture, TestBed } from '@angular/core/testing';

import { routes } from '../../app.routes';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
  });

  it('enlaza una sola vez todas las páginas del sitio', () => {
    const enlaces = [...fixture.nativeElement.querySelectorAll('a[href^="/"]')].map(
      (a: HTMLAnchorElement) => a.getAttribute('href'),
    );
    const paginas = routes
      .map((r) => `/${r.path}`)
      .filter((ruta) => !/[:*]|404/.test(ruta));

    expect(paginas.length).toBeGreaterThan(15);
    expect(enlaces.sort()).toEqual(paginas.sort());
  });
});
