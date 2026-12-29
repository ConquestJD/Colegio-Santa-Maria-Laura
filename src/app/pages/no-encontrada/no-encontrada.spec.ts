import { ComponentFixture, TestBed } from '@angular/core/testing';
import { routes } from '../../app.routes';
import { NoEncontrada } from './no-encontrada';

describe('NoEncontrada', () => {
  let fixture: ComponentFixture<NoEncontrada>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(NoEncontrada);
    await fixture.whenStable();
  });

  it('ofrece volver al inicio', () => {
    expect(fixture.nativeElement.querySelector('.boton').getAttribute('href')).toBe('/');
  });

  it('solo propone páginas que existen', () => {
    const paginas = routes.map((r) => `/${r.path}`);
    const enlaces = [...fixture.nativeElement.querySelectorAll('li a')].map(
      (a: HTMLAnchorElement) => a.getAttribute('href'),
    );

    expect(enlaces.length).toBe(4);
    enlaces.forEach((href) => expect(paginas).toContain(href));
  });
});
