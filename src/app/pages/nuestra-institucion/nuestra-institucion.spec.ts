import { ComponentFixture, TestBed } from '@angular/core/testing';
import { routes } from '../../app.routes';
import { NuestraInstitucion } from './nuestra-institucion';

describe('NuestraInstitucion', () => {
  let fixture: ComponentFixture<NuestraInstitucion>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(NuestraInstitucion);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('muestra el organigrama completo y en orden', () => {
    const textos = (s: string) => [...host.querySelectorAll(s)].map((e) => e.textContent?.trim());
    expect(textos('.org__direccion li')).toEqual([
      'Promotora LSC',
      'Consejo de Dirección',
      'Dirección General',
    ]);
    expect(textos('.area__titulo')).toEqual([
      'Dirección de Orientación',
      'Dirección de Estudios',
      'Administración',
    ]);
    expect(textos('.area__lista li').length).toBe(13);
  });

  it('describe todas las fotos y enlaza con páginas que existen', () => {
    host.querySelectorAll('img').forEach((img) => expect(img.alt.length).toBeGreaterThan(20));
    const paginas = routes.map((r) => `/${r.path}`);
    host
      .querySelectorAll('a[href^="/"]')
      .forEach((a) => expect(paginas).toContain(a.getAttribute('href')));
  });
});
