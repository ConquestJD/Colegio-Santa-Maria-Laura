import { TestBed } from '@angular/core/testing';

import { AvisoEstadisticas } from './aviso-estadisticas';
import { Estadisticas, ID_GA4 } from './estadisticas';

describe('Estadisticas', () => {
  type Ventana = { dataLayer?: ArrayLike<unknown>[] } & Record<string, unknown>;
  const ventana = window as unknown as Ventana;
  const scriptGoogle = () => document.querySelector('script[src*="googletagmanager"]');
  const eventos = () =>
    (ventana.dataLayer ?? []).map((a) => [...Array.from(a)]).filter((a) => a[0] === 'event');

  const crear = (id: string | null) => {
    TestBed.configureTestingModule({ providers: [{ provide: ID_GA4, useValue: id }] });
    const estadisticas = TestBed.inject(Estadisticas);
    estadisticas.iniciar();
    return estadisticas;
  };

  const limpiar = () => {
    localStorage.clear();
    delete ventana.dataLayer;
    scriptGoogle()?.remove();
    document.body.innerHTML = '';
  };
  beforeEach(limpiar);
  afterEach(limpiar);

  it('sin ID no pregunta ni carga nada', () => {
    const estadisticas = crear(null);
    estadisticas.pagina();
    estadisticas.preguntar();
    expect(estadisticas.porPreguntar()).toBe(false);
    expect(scriptGoogle()).toBeNull();
  });

  it('no carga nada de Google hasta que el visitante acepta', async () => {
    const estadisticas = crear('G-PRUEBA');
    const fixture = TestBed.createComponent(AvisoEstadisticas);
    await fixture.whenStable();
    estadisticas.pagina();
    expect(estadisticas.porPreguntar()).toBe(true);
    expect(scriptGoogle()).toBeNull();
    expect(ventana.dataLayer).toBeUndefined();

    const [no, si] = fixture.nativeElement.querySelectorAll('button');
    expect(no.textContent).toContain('No');
    si.click();
    expect(scriptGoogle()?.getAttribute('src')).toContain('id=G-PRUEBA');
    expect(eventos().map((e) => e[1])).toEqual(['page_view']);
    expect(estadisticas.porPreguntar()).toBe(false);
  });

  it('recuerda la respuesta: si dijo que no, ni pregunta ni cuenta', () => {
    localStorage.setItem('sml-estadisticas', 'no');
    const estadisticas = crear('G-PRUEBA');
    estadisticas.pagina();
    expect(estadisticas.porPreguntar()).toBe(false);
    expect(scriptGoogle()).toBeNull();
  });

  it('cuenta los contactos con el colegio, pero no las noticias compartidas', () => {
    localStorage.setItem('sml-estadisticas', 'si');
    crear('G-PRUEBA');
    document.body.innerHTML = `
      <a href="https://api.whatsapp.com/send?phone=51983615460&text=Hola"><span>WhatsApp</span></a>
      <a href="tel:+51983615460"><span>Llamar</span></a>
      <a href="mailto:info@santamarialaura.edu.pe"><span>Correo</span></a>
      <a href="https://api.whatsapp.com/send?text=Noticia"><span>Compartir</span></a>`;
    document.body.addEventListener('click', (e) => e.preventDefault());
    document.querySelectorAll('span').forEach((s) => s.click());
    expect(eventos().map((e) => e[1])).toEqual([
      'page_view',
      'contacto_whatsapp',
      'contacto_telefono',
      'contacto_correo',
    ]);
  });

  it('si cambia de opinión, deja de contar y borra las cookies', () => {
    localStorage.setItem('sml-estadisticas', 'si');
    const estadisticas = crear('G-PRUEBA');
    document.cookie = '_ga=GA1.1.123; path=/';
    const antes = eventos().length;

    estadisticas.decidir('no');
    estadisticas.pagina();
    expect(eventos().length).toBe(antes);
    expect(ventana['ga-disable-G-PRUEBA']).toBe(true);
    expect(document.cookie).not.toContain('_ga');
    expect(localStorage.getItem('sml-estadisticas')).toBe('no');
  });
});
