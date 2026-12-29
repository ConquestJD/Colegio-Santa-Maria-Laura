import { ComponentFixture, TestBed } from '@angular/core/testing';
import { routes } from '../../app.routes';
import { ADMISION } from '../../shared/site-config';
import { Admision } from './admision';

describe('Admision', () => {
  let component: Admision;
  let fixture: ComponentFixture<Admision>;
  let pagina: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Admision] }).compileComponents();

    fixture = TestBed.createComponent(Admision);
    component = fixture.componentInstance;
    pagina = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('ofrece todas las edades de 3 a 16 años, sin repetir ni saltar ninguna', () => {
    const edades = [...pagina.querySelectorAll<HTMLInputElement>('.edad input')].map((i) => +i.value);

    expect(edades).toEqual(Array.from({ length: 14 }, (_, i) => i + 3));
  });

  it('dice el grado que corresponde a cada edad', () => {
    const casos: [number, string, string][] = [
      [3, 'Inicial de 3 años', 'Inicial'],
      [5, 'Inicial de 5 años', 'Inicial'],
      [6, '1.º de Primaria', 'Primaria'],
      [11, '6.º de Primaria', 'Primaria'],
      [12, '1.º de Secundaria', 'Secundaria'],
      [16, '5.º de Secundaria', 'Secundaria'],
    ];

    for (const [edad, grado, nivel] of casos) {
      component.edad.set(edad);
      expect(component.grado()).toBe(grado);
      expect(component.nivel().nombre).toBe(nivel);
    }
  });

  it('al elegir una edad cambia el grado y el mensaje de WhatsApp', async () => {
    pagina.querySelector<HTMLInputElement>('.edad input[value="13"]')!.click();
    await fixture.whenStable();

    const nivel = pagina.querySelector('.nivel')!;
    expect(nivel.querySelector('h3')?.textContent).toBe('2.º de Secundaria');
    expect(nivel.querySelector('.text-link')?.getAttribute('href')).toBe('/niveles/secundaria');
    expect(decodeURIComponent(nivel.querySelector<HTMLAnchorElement>('.boton')!.href)).toContain(
      `2.º de Secundaria para el año escolar ${ADMISION.anio}`,
    );
  });

  it('las cuentas de la pensión cuadran', () => {
    const { pension, matricula, pensionesAlAnio } = ADMISION;
    const montos = [...pagina.querySelectorAll('.cuenta dd')].map((dd) =>
      Number(dd.textContent?.replace(/[^\d.]/g, '').replace(/^\./, '')),
    );

    expect(montos).toEqual([
      matricula,
      pension * pensionesAlAnio,
      matricula + pension * pensionesAlAnio,
    ]);
    expect(component.soles(349)).toBe('S/\u00A0349');
    expect(component.soles(349 * 0.9)).toBe('S/\u00A0314.10');
    expect(component.soles(3490 * 0.95)).toBe('S/\u00A03315.50');
  });

  it('enlaza con páginas que existen y con secciones de esta página', () => {
    const paginas = ['/', ...routes.map((r) => `/${r.path}`)];
    const enlaces = [...pagina.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')!);

    expect(enlaces.length).toBeGreaterThan(4);
    for (const enlace of enlaces) {
      const [ruta, seccion] = enlace.split('#');
      expect(paginas).toContain(ruta);
      if (seccion) expect(pagina.querySelector(`#${seccion}`)).not.toBeNull();
    }
  });
});
