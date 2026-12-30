import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it('oscurece el menú al bajar por la página', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.componentInstance.isAtTop()).toBe(true);

    vi.stubGlobal('scrollY', 100);
    window.dispatchEvent(new Event('scroll'));
    expect(fixture.componentInstance.isAtTop()).toBe(false);
    vi.stubGlobal('scrollY', 0);
  });

  it('deja saltar al contenido con el primer enlace, sin cambiar de página', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/comedor');
    await fixture.whenStable();

    const pagina: HTMLElement = fixture.nativeElement;
    document.body.append(pagina);
    const enlace = pagina.querySelector<HTMLAnchorElement>('a')!;
    expect(enlace.getAttribute('href')).toBe('/comedor#contenido');
    enlace.click();
    expect(document.activeElement).toBe(pagina.querySelector('main'));
    expect(TestBed.inject(Router).url).toBe('/comedor');
  });

  it('no suma su animación a la del navegador al volver deslizando', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const volver = (hasUAVisualTransition: boolean) =>
      window.dispatchEvent(Object.assign(new PopStateEvent('popstate'), { hasUAVisualTransition }));

    volver(true);
    expect(document.documentElement.classList).toContain('sin-telon');
    volver(false);
    expect(document.documentElement.classList).not.toContain('sin-telon');
  });

  it('muestra la página 404 en direcciones y noticias que no existen', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    for (const url of ['/no-existe', '/blog/noticia-inventada']) {
      await router.navigateByUrl(url);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('h1').textContent).toContain('no existe');
      expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
      expect(document.querySelector('link[rel="canonical"]')).toBeNull();
    }
  });

  it('abre una noticia del blog con su título corto para Google', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/blog/batalla-tarapaca');
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Batalla de Tarapacá');
    expect(document.title).toBe('Batalla de Tarapacá: 27 de noviembre | Santa María Laura');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toMatch(/^index/);
  });
});
