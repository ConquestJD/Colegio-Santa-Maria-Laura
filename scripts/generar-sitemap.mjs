// Genera public/sitemap.xml a partir de las rutas y de las noticias del blog.
// Se ejecuta solo antes de cada `npm run build`.
import { readFile, writeFile } from 'node:fs/promises';

const ORIGIN = 'https://www.santamarialaura.edu.pe';
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

const routes = await read('src/app/app.routes.ts');
const posts = await read('src/app/pages/blog/data/blog-posts.ts');

const pages = [...routes.matchAll(/^\s+path: '(\/[^']*)'/gm)]
  .map((match) => match[1])
  .filter((path) => path !== '/404');
const articles = [...posts.matchAll(/^\s+slug: '([^']+)'/gm)].map((match) => `/blog/${match[1]}`);

if (pages.length === 0 || articles.length === 0) {
  throw new Error('No se encontraron rutas o noticias: revisa las expresiones de este script.');
}

const urls = [...pages, ...articles].map((path) => `  <url><loc>${ORIGIN}${path}</loc></url>`);
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n');

await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml: ${urls.length} páginas`);
