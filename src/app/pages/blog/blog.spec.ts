import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Blog } from './blog';
import { BLOG_POSTS } from './data/blog-posts';

describe('Blog', () => {
  let component: Blog;
  let fixture: ComponentFixture<Blog>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blog],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Blog);
    component = fixture.componentInstance;
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  const buscar = (texto: string) => {
    component.busqueda.set(texto);
    return component.visibles().map((p) => p.slug);
  };

  it('enlaza todas las noticias, cada una una vez', () => {
    const enlaces = Array.from(page.querySelectorAll('a[href^="/blog/"]')).map((a) =>
      a.getAttribute('href'),
    );
    expect(enlaces).toEqual(BLOG_POSTS.map((p) => `/blog/${p.slug}`));
  });

  it('busca igual con tildes, sin tildes y en mayúsculas', () => {
    expect(buscar('educación').length).toBeGreaterThan(0);
    expect(buscar('educacion')).toEqual(buscar('educación'));
    expect(buscar('EDUCACION')).toEqual(buscar('educación'));
  });

  it('encuentra varias palabras aunque no estén seguidas', () => {
    expect(buscar('batalla peruano')).toContain('batalla-tarapaca');
  });

  it('al filtrar por tema incluye también la noticia de portada', async () => {
    const boton = Array.from(page.querySelectorAll<HTMLButtonElement>('.tema')).find(
      (b) => b.textContent?.trim() === component.portada.categoria,
    )!;
    boton.click();
    await fixture.whenStable();

    const esperadas = BLOG_POSTS.filter((p) => p.categoria === component.portada.categoria);
    expect(boton.getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelectorAll('.noticias > li').length).toBe(esperadas.length);
    expect(page.querySelector('.total')?.textContent).toContain(`${esperadas.length} noticias`);
  });

  it('avisa si no hay resultados y permite volver a verlas todas', async () => {
    buscar('xyzxyz');
    await fixture.whenStable();
    expect(page.querySelector('.noticias')).toBeNull();
    expect(page.querySelector('.total')?.textContent).toContain('No encontramos');

    page.querySelector<HTMLButtonElement>('.todas')!.click();
    await fixture.whenStable();
    expect(page.querySelectorAll('.noticias > li').length).toBe(BLOG_POSTS.length - 1);
  });
});
