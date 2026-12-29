import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElementosInstitucionales } from './elementos-institucionales';

describe('ElementosInstitucionales', () => {
  let fixture: ComponentFixture<ElementosInstitucionales>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ElementosInstitucionales);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('explica las siete partes del escudo, cada una con su punto', () => {
    const partes = [...host.querySelectorAll<HTMLElement>('.escudo__lista li')];
    expect(partes.length).toBe(7);
    partes.forEach((li) => {
      expect(li.querySelector('p')?.textContent?.trim()).toBeTruthy();
      ['--x', '--y'].forEach((eje) => {
        const valor = Number(li.style.getPropertyValue(eje));
        expect(valor).toBeGreaterThan(0);
        expect(valor).toBeLessThan(100);
      });
    });
  });

  it('describe el escudo a quien no lo ve', () => {
    expect(host.querySelector<HTMLImageElement>('.escudo img')?.alt).toContain('cruz azul');
  });
});
