import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';
import { normalizeText } from '../../shared/normalize-text';
import { BLOG_POSTS, BlogPost, fechaLarga } from './data/blog-posts';
import { FilaNoticia } from './fila-noticia/fila-noticia';

const TODAS = 'Todas';

@Component({
  selector: 'app-blog',
  imports: [Cabecera, Cierre, FilaNoticia, RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blog {
  readonly fechaLarga = fechaLarga;

  /** La noticia más reciente abre la página; la lista empieza por la siguiente. */
  readonly portada = BLOG_POSTS[0];

  /** Temas, del que tiene más noticias al que tiene menos. */
  readonly temas = [TODAS, ...temasPorCantidad(BLOG_POSTS)];

  readonly tema = signal(TODAS);
  readonly busqueda = signal('');

  private readonly palabras = computed(() =>
    normalizeText(this.busqueda()).split(/\s+/).filter(Boolean),
  );
  readonly filtrando = computed(() => this.tema() !== TODAS || this.palabras().length > 0);

  readonly visibles = computed(() => {
    if (!this.filtrando()) return BLOG_POSTS.slice(1);
    return BLOG_POSTS.filter(
      (p) => (this.tema() === TODAS || p.categoria === this.tema()) && contiene(p, this.palabras()),
    );
  });

  readonly total = computed(() => {
    const n = this.visibles().length;
    if (n === 0) return 'No encontramos ninguna noticia.';
    return n === 1 ? '1 noticia' : `${n} noticias`;
  });

  readonly fotoCierre = fotoGrande(
    '/assets/nuestra-institucion/entrada',
    1690,
    880,
    'Entrada principal del colegio, con plantas a los lados',
  );

  verTodas(): void {
    this.tema.set(TODAS);
    this.busqueda.set('');
  }
}

function temasPorCantidad(noticias: readonly BlogPost[]): string[] {
  const cantidad = new Map<string, number>();
  for (const { categoria } of noticias) {
    cantidad.set(categoria, (cantidad.get(categoria) ?? 0) + 1);
  }
  return [...cantidad.keys()].sort((a, b) => cantidad.get(b)! - cantidad.get(a)!);
}

/** Busca sin distinguir tildes ni mayúsculas, y aunque las palabras no estén seguidas. */
function contiene(p: BlogPost, palabras: string[]): boolean {
  const texto = normalizeText(
    [p.titulo, p.excerpt, p.categoria, p.autor ?? '', ...(p.tags ?? [])].join(' '),
  );
  return palabras.every((palabra) => texto.includes(palabra));
}
