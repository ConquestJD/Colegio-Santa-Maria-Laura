import { RenderMode, ServerRoute } from '@angular/ssr';

// Lista de todos los slugs de los blogs para prerendering
const blogSlugs = [
  'dia-internacional-educacion-24-enero',
  'segundo-dia-logro-colegio-santa-maria-laura',
  'campana-navidad-laureana-solidaria',
  'conmemoracion-batalla-ayacucho',
  'dia-inmaculada-concepcion',
  'batalla-tarapaca',
  'dia-derechos-nino',
  'dia-educacion-primaria',
  'dia-internacional-violencia-acoso-escolar',
  'aniversario-151-abancay',
  'importancia-comer-familia',
  'dia-todos-santos',
  'serenata-laureana',
  'aniversario-32-colegio-21-octubre-2025',
  'dia-mundial-salud-mental',
  'conmemoracion-combate-angamos'
];

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      return blogSlugs.map(slug => ({ id: slug }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
