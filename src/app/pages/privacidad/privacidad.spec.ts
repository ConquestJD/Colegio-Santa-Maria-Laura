import { TestBed } from '@angular/core/testing';

import { ID_GA4, Estadisticas } from '../../shared/estadisticas/estadisticas';
import { Privacidad } from './privacidad';

describe('Privacidad', () => {
  const abrir = async (id: string | null) => {
    TestBed.configureTestingModule({ providers: [{ provide: ID_GA4, useValue: id }] });
    const fixture = TestBed.createComponent(Privacidad);
    await fixture.whenStable();
    return fixture;
  };

  it('sin estadísticas configuradas, dice que no hay cookies y no ofrece elegir', async () => {
    const pagina: HTMLElement = (await abrir(null)).nativeElement;
    expect(pagina.textContent).toContain('no cuenta las visitas ni usa cookies');
    expect(pagina.querySelector('button')).toBeNull();
  });

  it('con estadísticas, muestra lo elegido y permite cambiarlo', async () => {
    const fixture = await abrir('G-PRUEBA');
    const pagina: HTMLElement = fixture.nativeElement;
    const estadisticas = TestBed.inject(Estadisticas);
    expect(pagina.textContent).toContain('Todavía no has elegido');

    estadisticas.decidir('no');
    await fixture.whenStable();
    expect(pagina.textContent).toContain('no contamos tu visita');

    pagina.querySelector('button')!.click();
    expect(estadisticas.porPreguntar()).toBe(true);
    localStorage.clear();
  });
});
