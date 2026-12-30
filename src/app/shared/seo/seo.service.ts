import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoData {
  /** Page-specific title segment (without the brand suffix). */
  title: string;
  /** Meta description (~150-160 chars recommended). */
  description: string;
  /** Optional override for the full <title>. When set, used as-is. */
  fullTitle?: string;
  /** Path-relative or absolute URL of the page (for canonical/OG). */
  path?: string;
  /** Optional social share image (absolute or root-relative). */
  image?: string;
  /** Optional keywords list. */
  keywords?: string[];
  /** Texto alternativo de la imagen al compartir. */
  imageAlt?: string;
  /** og:type — defaults to "website". */
  type?: string;
  /** Pide a los buscadores que no indexen la página (p. ej. la 404). */
  noindex?: boolean;
  /** Datos estructurados propios de la página (schema.org). Los del colegio están en index.html. */
  datos?: readonly object[];
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  /** Production origin used to build canonical / OG absolute URLs. */
  static readonly ORIGIN = 'https://www.santamarialaura.edu.pe';
  static readonly BRAND = 'Colegio Santa María Laura';
  /** Marca corta para títulos largos: Google corta a partir de unos 60 caracteres. */
  static readonly SHORT_BRAND = 'Santa María Laura';
  /** 1200×630, la medida que piden WhatsApp, Facebook y X. */
  static readonly DEFAULT_IMAGE = '/assets/compartir-sml.jpg';
  private static readonly ROBOTS =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  update(data: SeoData): void {
    const fullTitle = data.fullTitle ?? `${data.title} | ${SeoService.BRAND}`;
    const url = this.absoluteUrl(data.path);
    const image = this.absoluteUrl(data.image ?? SeoService.DEFAULT_IMAGE);
    const type = data.type ?? 'website';

    this.title.setTitle(fullTitle);

    this.setName('description', data.description);
    if (data.keywords?.length) {
      this.setName('keywords', data.keywords.join(', '));
    }

    this.setProperty('og:title', fullTitle);
    this.setProperty('og:description', data.description);
    this.setProperty('og:type', type);
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);
    this.setProperty('og:image:alt', data.imageAlt ?? 'Colegio Santa María Laura, Abancay');
    if (data.image) {
      this.meta.removeTag('property="og:image:width"');
      this.meta.removeTag('property="og:image:height"');
    } else {
      this.setProperty('og:image:width', '1200');
      this.setProperty('og:image:height', '630');
    }

    this.setName('twitter:title', fullTitle);
    this.setName('twitter:description', data.description);
    this.setName('twitter:image', image);

    this.setName('robots', data.noindex ? 'noindex, follow' : SeoService.ROBOTS);
    this.setCanonical(data.noindex ? null : url);
    this.setDatos(data.datos);
  }

  /** Dirección completa de una página o de un archivo de la web. */
  absoluteUrl(path?: string): string {
    if (!path) return SeoService.ORIGIN + '/';
    if (/^https?:\/\//i.test(path)) return path;
    return SeoService.ORIGIN + (path.startsWith('/') ? path : '/' + path);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setCanonical(href: string | null): void {
    // Works in both SSR (DOCUMENT) and browser.
    const head = this.doc.head;
    if (!head) return;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setDatos(datos?: readonly object[]): void {
    const id = 'datos-pagina';
    let script = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (!datos?.length) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify(datos).replace(/</g, '\\u003c');
  }

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}
