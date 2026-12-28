import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  let host: HTMLElement;

  const button = () => host.querySelector<HTMLButtonElement>('.nv-dd button')!;
  const setDevice = (device: { hover: boolean; width: number }) => {
    vi.stubGlobal('matchMedia', () => ({ matches: device.hover }));
    vi.stubGlobal('innerWidth', device.width);
  };

  beforeEach(async () => {
    setDevice({ hover: true, width: 1366 });
    fixture = TestBed.createComponent(Navbar);
    host = fixture.nativeElement;
    document.body.append(host);
    await fixture.whenStable();
  });

  afterEach(() => host.remove());

  it('con ratón, el clic no cierra el panel que se abrió al pasar por encima', () => {
    host.querySelector('.nv-dd')!.dispatchEvent(new MouseEvent('mouseenter'));
    expect(fixture.componentInstance.openDropdown()).toBe('institucion');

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
});
