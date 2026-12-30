import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';
import { SeoService } from '../../shared/seo/seo.service';
import { BLOG_CONTENTS, BlogContent } from '../blog/data/blog-contents';
import {
  BLOG_POSTS,
  BlogPost,
  fechaLarga,
  findBlogPost,
  imagenParaCompartir,
} from '../blog/data/blog-posts';
import { FilaNoticia } from '../blog/fila-noticia/fila-noticia';

type Noticia = BlogPost & BlogContent;

const PALABRAS_POR_MINUTO = 200;

@Component({
  selector: 'app-blog-seleccionado',
  imports: [Cierre, FilaNoticia, RouterLink],
  templateUrl: './blog-seleccionado.html',
  styleUrl: './blog-seleccionado.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogSeleccionado {
  private readonly seo = inject(SeoService);
  private readonly documento = inject(DOCUMENT);
  private readonly visor = viewChild<ElementRef<HTMLDialogElement>>('visor');

  readonly fechaLarga = fechaLarga;
  readonly noticia = signal<Noticia | null>(null);
  /** Resultado de copiar el enlace. */
  readonly aviso = signal('');
  /** Posición de la foto que muestra el visor. */
  readonly actual = signal(0);

  readonly fotos = computed(() => this.noticia()?.galeria ?? []);
  readonly tituloFotos = computed(() => this.noticia()?.galeriaTitulo ?? 'Fotos de la actividad');
  readonly fotoAmpliada = computed(() => this.fotos()[this.actual()]);
  readonly minutos = computed(() => minutosDeLectura(this.noticia()?.contenido ?? ''));
  readonly otras = computed(() => otrasNoticias(this.noticia()));

  private readonly enlace = computed(() => `${SeoService.ORIGIN}/blog/${this.noticia()?.slug}`);
  readonly redes = computed(() => {
    const url = encodeURIComponent(this.enlace());
    const titulo = encodeURIComponent(this.noticia()?.titulo ?? '');
    return [
      { nombre: 'WhatsApp', url: `https://api.whatsapp.com/send?text=${titulo}%20${url}` },
      { nombre: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
      { nombre: 'X', url: `https://twitter.com/intent/tweet?text=${titulo}&url=${url}` },
    ];
  });

  readonly fotoCierre = fotoGrande(
    '/assets/inicio/cierre-patio',
    1646,
    1015,
    'Patio interior del colegio, con jardín y pasillos en cada piso',
  );

  constructor() {
    // Al pasar de una noticia a otra, el componente es el mismo y solo cambia la dirección.
    inject(ActivatedRoute)
      .params.pipe(takeUntilDestroyed())
      .subscribe(({ id }) => this.mostrar(id));
    inject(DestroyRef).onDestroy(() => this.alCerrarVisor());
  }

  async copiarEnlace(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.enlace());
      this.aviso.set('Enlace copiado');
    } catch {
      this.aviso.set('No se pudo copiar. Cópialo desde la barra del navegador.');
    }
  }

  abrirVisor(posicion: number): void {
    this.actual.set(posicion);
    this.visor()?.nativeElement.showModal();
    this.documento.documentElement.classList.add('is-nav-locked');
  }

  pasarFoto(paso: 1 | -1): void {
    this.actual.update((i) => Math.min(Math.max(i + paso, 0), this.fotos().length - 1));
  }

  cerrarSiEsFondo(event: MouseEvent): void {
    const visor = this.visor()?.nativeElement;
    if (event.target === visor) visor?.close();
  }

  alCerrarVisor(): void {
    this.documento.documentElement.classList.remove('is-nav-locked');
  }

  private mostrar(id: string): void {
    const post = findBlogPost(id);
    this.noticia.set(post ? { ...post, ...BLOG_CONTENTS[post.slug] } : null);
    this.aviso.set('');
    if (!post) return;

    this.seo.update({
      fullTitle: `${post.tituloSeo} | ${SeoService.SHORT_BRAND}`,
      title: post.titulo,
      description: post.metaDescripcion || post.excerpt,
      path: `/blog/${post.slug}`,
      image: imagenParaCompartir(post),
      imageAlt: post.foto?.alt,
      keywords: post.keywords,
      type: 'article',
      datos: this.datosDe(post),
    });
  }

  /** Lo que Google necesita para tratarla como noticia: fecha, foto, tema y quién la publica. */
  private datosDe(post: BlogPost): object[] {
    const url = this.seo.absoluteUrl(`/blog/${post.slug}`);
    const colegio = {
      '@type': 'School',
      name: SeoService.BRAND,
      url: this.seo.absoluteUrl(),
      logo: this.seo.absoluteUrl('/assets/icono-192.png'),
    };
    const ruta = [
      { nombre: 'Inicio', url: this.seo.absoluteUrl() },
      { nombre: 'Blog', url: this.seo.absoluteUrl('/blog') },
      { nombre: post.titulo, url },
    ];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.titulo,
        description: post.metaDescripcion || post.excerpt,
        image: [post.foto?.src, imagenParaCompartir(post)]
          .filter((foto) => foto !== undefined)
          .map((foto) => this.seo.absoluteUrl(foto)),
        datePublished: post.fecha,
        articleSection: post.categoria,
        inLanguage: 'es-PE',
        mainEntityOfPage: url,
        author: colegio,
        publisher: colegio,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: ruta.map((paso, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: paso.nombre,
          item: paso.url,
        })),
      },
    ];
  }
}

function minutosDeLectura(html: string): number {
  const palabras = html.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / PALABRAS_POR_MINUTO));
}

/** Tres noticias: primero las del mismo tema y, si faltan, las más recientes. */
function otrasNoticias(actual: BlogPost | null): BlogPost[] {
  const resto = BLOG_POSTS.filter((p) => p.slug !== actual?.slug);
  const mismoTema = resto.filter((p) => p.categoria === actual?.categoria);
  return [...new Set([...mismoTema, ...resto])].slice(0, 3);
}
