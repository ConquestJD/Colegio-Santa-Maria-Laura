import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NuestrasMetas } from './nuestras-metas';

describe('NuestrasMetas', () => {
  let fixture: ComponentFixture<NuestrasMetas>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(NuestrasMetas);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('presenta la misión, la visión y los cinco valores', () => {
    const titulos = [...host.querySelectorAll('h2, h3')].map((h) => h.textContent?.trim());
    ['Nuestra misión', 'Nuestra visión', 'Respeto', 'Honestidad'].forEach((t) =>
      expect(titulos).toContain(t),
    );
    expect(host.querySelectorAll('.valores__lista li').length).toBe(5);
  });

  it('no usa las ilustraciones antiguas', () => {
    const fotos = [...host.querySelectorAll('img')].map((i) => i.getAttribute('src'));
    expect(fotos.length).toBe(3);
    fotos.forEach((src) => expect(src).toMatch(/(nuestras-metas|fotos)\/(dia-del-logro|primaria-mapa|sala-computo)/));
  });
});
