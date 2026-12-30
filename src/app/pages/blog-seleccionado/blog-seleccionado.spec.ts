import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

import { SeoService } from '../../shared/seo/seo.service';
import { BlogSeleccionado } from './blog-seleccionado';

describe('BlogSeleccionado', () => {
  const params = new BehaviorSubject({ id: 'serenata-laureana' });
  let fixture: ComponentFixture<BlogSeleccionado>;
  let page: HTMLElement;

  beforeEach(async () => {
    params.next({ id: 'serenata-laureana' });
    await TestBed.configureTestingModule({
      imports: [BlogSeleccionado],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { params } }],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogSeleccionado);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('muestra la noticia con su fecha, su foto y su texto', () => {
    expect(page.querySelector('h1')?.textContent).toContain('Serenata Laureana');
    expect(page.querySelector('.nota__dato time')?.textContent).toBe('25 de octubre de 2025');
    expect(page.querySelector('.nota__foto img')?.getAttribute('src')).toContain('serenata.webp');
    expect(page.querySelector('.nota__foto--columna')).toBeNull();
    expect(page.querySelectorAll('.prosa h2').length).toBeGreaterThan(0);
  });

  it('comparte la dirección pública de la noticia y la foto preparada para redes', () => {
    const direccion = encodeURIComponent('https://www.santamarialaura.edu.pe/blog/serenata-laureana');
    const enlaces = Array.from(page.querySelectorAll<HTMLAnchorElement>('.compartir a'));
    expect(enlaces.length).toBe(3);
    expect(enlaces.every((a) => a.href.includes(direccion))).toBe(true);
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://www.santamarialaura.edu.pe/assets/blog/noticias/serenata-compartir.jpg',
    );
  });

  it('describe la noticia para Google y retira esos datos al salir de ella', () => {
    const datos = () => document.getElementById('datos-pagina');
    const [noticia, ruta] = JSON.parse(datos()!.textContent!);
    expect(noticia).toMatchObject({
      '@type': 'BlogPosting',
      datePublished: '2025-10-25',
      mainEntityOfPage: 'https://www.santamarialaura.edu.pe/blog/serenata-laureana',
    });
    expect(noticia.headline).toContain('Serenata Laureana');
    expect(noticia.image).toContain(
      'https://www.santamarialaura.edu.pe/assets/blog/noticias/serenata.webp',
    );
    expect(ruta.itemListElement.map((p: { position: number }) => p.position)).toEqual([1, 2, 3]);

    TestBed.inject(SeoService).update({ title: 'Otra página', description: '' });
    expect(datos()).toBeNull();
  });

  it('amplía las fotos y pasa de una a otra sin salirse', async () => {
    const visor = page.querySelector('dialog')!;
    visor.showModal = vi.fn();
    page.querySelectorAll<HTMLButtonElement>('.galeria__foto')[0].click();
    await fixture.whenStable();
    expect(visor.showModal).toHaveBeenCalled();
    expect(visor.textContent).toContain('1 de 4');

    for (const paso of [-1, 1, 1, 1, 1] as const) fixture.componentInstance.pasarFoto(paso);
    await fixture.whenStable();
    expect(visor.textContent).toContain('4 de 4');
    const botones = Array.from(visor.querySelectorAll('button'));
    expect(botones.map((b) => b.getAttribute('aria-disabled'))).toEqual(['false', 'true', null]);
    expect(botones.some((b) => b.disabled)).toBe(false);

    visor.dispatchEvent(new Event('close'));
    expect(document.documentElement.classList).not.toContain('is-nav-locked');
  });

  it('cambia de noticia sin repetirla entre las otras, y pone la foto pequeña en la columna del texto', async () => {
    params.next({ id: 'batalla-tarapaca' });
    await fixture.whenStable();

    expect(page.querySelector('h1')?.textContent).toContain('Tarapacá');
    expect(page.querySelector('.nota__foto--columna img')?.getAttribute('src')).toContain('tarapaca.webp');
    expect(page.querySelector('.galeria')).toBeNull();
    const otras = Array.from(page.querySelectorAll('.otras a')).map((a) => a.getAttribute('href'));
    expect(otras.length).toBe(3);
    expect(otras).not.toContain('/blog/batalla-tarapaca');
  });

  it('avisa cuando las fotos son de otra actividad', async () => {
    expect(page.querySelector('#fotos-title')?.textContent).toBe('Fotos de la actividad');
    params.next({ id: 'talleres-verano-2027' });
    await fixture.whenStable();

    expect(page.querySelector('#fotos-title')?.textContent).toBe('Así cerramos los talleres de 2026');
    expect(page.querySelector('figcaption')?.textContent).toContain('2026');
  });
});
