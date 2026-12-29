import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  let host: HTMLElement;

  const button = () => host.querySelector<HTMLButtonElement>('.nv-dd button')!;
  /** Mueve el ratón sobre un grupo del menú (0 Institución, 1 Niveles, 2 Servicios) y espera. */
  const raton = (tipo: 'mouseenter' | 'mouseleave', grupo: number, espera: number) => {
    host.querySelectorAll('.nv-dd')[grupo].dispatchEvent(new MouseEvent(tipo));
    vi.advanceTimersByTime(espera);
    return fixture.componentInstance.openDropdown();
  };
  const setDevice = (device: { hover: boolean; width: number }) => {
    vi.stubGlobal('matchMedia', () => ({ matches: device.hover }));
    vi.stubGlobal('innerWidth', device.width);
  };

  beforeEach(async () => {
    setDevice({ hover: true, width: 1366 });
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    fixture = TestBed.createComponent(Navbar);
    host = fixture.nativeElement;
    document.body.append(host);
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
    host.remove();
  });

  it('cruzar el menú con el ratón no abre paneles, y salirse un instante no los cierra', () => {
    vi.useFakeTimers();
    expect(raton('mouseenter', 0, 40)).toBeNull();
    expect(raton('mouseleave', 0, 0)).toBeNull();
    expect(raton('mouseenter', 1, 40)).toBeNull();
    expect(raton('mouseleave', 1, 1000)).toBeNull();

    expect(raton('mouseenter', 1, 150)).toBe('niveles');
    expect(fixture.componentInstance.isSwitching()).toBe(false);
    expect(raton('mouseleave', 1, 100)).toBe('niveles');
    expect(raton('mouseenter', 1, 1000)).toBe('niveles');

    raton('mouseleave', 1, 0);
    expect(raton('mouseenter', 2, 150)).toBe('servicios');
    expect(fixture.componentInstance.isSwitching()).toBe(true);
    expect(raton('mouseleave', 2, 300)).toBeNull();
  });

  it('las fotos de los paneles no se piden hasta abrir el primero', async () => {
    expect(host.querySelectorAll('.nv-panel img').length).toBe(0);
    button().click();
    await fixture.whenStable();
    expect(host.querySelectorAll('.nv-panel img').length).toBe(5);
  });

  it('el panel se cierra al salir con el tabulador, no al pulsar en una zona sin enlaces', () => {
    const grupo = host.querySelector('.nv-dd')!;
    const salir = (relatedTarget: Element | null) => {
      grupo.dispatchEvent(new FocusEvent('focusout', { relatedTarget }));
      return fixture.componentInstance.openDropdown();
    };
    button().click();
    expect(salir(null)).toBe('institucion');
    expect(salir(grupo.querySelector('a'))).toBe('institucion');
    expect(salir(host.querySelector('.nv-cta'))).toBeNull();
  });

  it('con ratón, el clic no cierra el panel que se abrió al pasar por encima', () => {
    vi.useFakeTimers();
    expect(raton('mouseenter', 0, 150)).toBe('institucion');

    button().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    expect(fixture.componentInstance.openDropdown()).toBe('institucion');
  });

  it('con teclado, Intro abre y cierra el panel', () => {
    button().focus();
    expect(fixture.componentInstance.openDropdown()).toBeNull();

    button().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
    expect(fixture.componentInstance.openDropdown()).toBe('institucion');
    button().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
    expect(fixture.componentInstance.openDropdown()).toBeNull();
  });

  it('en una tableta, el primer toque abre el panel', () => {
    setDevice({ hover: false, width: 1180 });
    button().focus();
    button().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    expect(fixture.componentInstance.openDropdown()).toBe('institucion');
  });

  it('el menú móvil cerrado no se puede alcanzar con el teclado', async () => {
    const drawer = host.querySelector('#nv-drawer')!;
    expect(drawer.hasAttribute('inert')).toBe(true);

    fixture.componentInstance.toggleMenu();
    await fixture.whenStable();
    expect(drawer.hasAttribute('inert')).toBe(false);
    expect(document.activeElement).toBe(host.querySelector('.nv-drawer__close'));

    fixture.componentInstance.onEscape();
    await fixture.whenStable();
    expect(drawer.hasAttribute('inert')).toBe(true);
    expect(document.activeElement).toBe(host.querySelector('.nv-burger'));
  });

  it('al girar una tableta con el menú abierto, la página no se queda bloqueada', async () => {
    setDevice({ hover: false, width: 820 });
    fixture.componentInstance.toggleMenu();
    expect(document.documentElement.classList).toContain('is-nav-locked');

    setDevice({ hover: false, width: 1180 });
    window.dispatchEvent(new Event('resize'));
    await fixture.whenStable();
    expect(fixture.componentInstance.isMenuOpen()).toBe(false);
    expect(document.documentElement.classList).not.toContain('is-nav-locked');
  });

  it('solo es transparente sobre una foto, con la página arriba y sin paneles abiertos', async () => {
    const transparente = async () => {
      await fixture.whenStable();
      return host.querySelector('.nv')!.classList.contains('is-over');
    };
    expect(await transparente()).toBe(true);

    fixture.componentInstance.openDropdown.set('niveles');
    expect(await transparente()).toBe(false);
    fixture.componentInstance.openDropdown.set(null);

    fixture.componentRef.setInput('isAtTop', false);
    expect(await transparente()).toBe(false);
    fixture.componentRef.setInput('isAtTop', true);
    expect(await transparente()).toBe(true);

    await TestBed.inject(Router).navigateByUrl('/infraestructura');
    expect(await transparente()).toBe(true);

    await TestBed.inject(Router).navigateByUrl('/niveles/primaria?desde=menu');
    expect(await transparente()).toBe(false);
    expect(host.querySelector('button.nv-link.is-active')?.textContent?.trim()).toBe('Niveles');
  });

  it('escritorio y móvil enlazan las mismas páginas, y todas existen', () => {
    const enlaces = (zona: string) =>
      [...host.querySelectorAll(`${zona} a[href^="/"]`)].map((a) => a.getAttribute('href'));
    const paginas = routes.map((r) => `/${r.path}`);

    expect(enlaces('.nv-nav').length).toBe(18);
    expect(enlaces('.nv-nav')).toEqual(enlaces('#nv-drawer'));
    enlaces('.nv-nav').forEach((href) => expect(paginas).toContain(href));
  });
});
