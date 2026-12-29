import { BLOG_CONTENTS } from './blog-contents';
import { BLOG_POSTS, fechaLarga } from './blog-posts';

describe('Datos del blog', () => {
  it('cada noticia tiene su texto, y no sobra ninguno', () => {
    expect(Object.keys(BLOG_CONTENTS).sort()).toEqual(BLOG_POSTS.map((p) => p.slug).sort());
  });

  it('van de la más reciente a la más antigua', () => {
    const fechas = BLOG_POSTS.map((p) => p.fecha);
    expect(fechas.every((f) => /^\d{4}-\d{2}-\d{2}$/.test(f))).toBe(true);
    expect(fechas).toEqual([...fechas].sort().reverse());
  });

  it('escribe las fechas completas', () => {
    expect(fechaLarga('2026-01-24')).toBe('24 de enero de 2026');
    expect(fechaLarga('2025-12-09')).toBe('9 de diciembre de 2025');
  });

  it('no repite slugs', () => {
    expect(new Set(BLOG_POSTS.map((p) => p.slug)).size).toBe(BLOG_POSTS.length);
  });

  it.each(BLOG_POSTS.map((p) => [p.slug, p.tituloSeo]))('%s: el título cabe en Google', (_slug, titulo) => {
    expect(`${titulo} | Santa María Laura`.length).toBeLessThanOrEqual(60);
  });
});
