import { BLOG_CONTENTS } from './blog-contents';
import { BLOG_POSTS } from './blog-posts';

describe('Datos del blog', () => {
  it('cada noticia tiene su texto, y no sobra ninguno', () => {
    expect(Object.keys(BLOG_CONTENTS).sort()).toEqual(BLOG_POSTS.map((p) => p.slug).sort());
  });

  it('no repite slugs', () => {
    expect(new Set(BLOG_POSTS.map((p) => p.slug)).size).toBe(BLOG_POSTS.length);
  });

  it.each(BLOG_POSTS.map((p) => [p.slug, p.tituloSeo]))('%s: el título cabe en Google', (_slug, titulo) => {
    expect(`${titulo} | Santa María Laura`.length).toBeLessThanOrEqual(60);
  });
});
