import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Injector,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SeoService } from '../../shared/seo/seo.service';
import { BLOG_CONTENTS, BlogContent } from '../blog/data/blog-contents';
import { BLOG_POSTS, BlogPost, findBlogPost } from '../blog/data/blog-posts';

type BlogArticle = BlogPost & BlogContent;

@Component({
  selector: 'app-blog-seleccionado',
  imports: [RouterLink, CommonModule],
  templateUrl: './blog-seleccionado.html',
  styleUrl: './blog-seleccionado.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogSeleccionado implements OnInit, OnDestroy, AfterViewInit {
  blogPost: BlogArticle | null = null;
  relatedPosts: BlogPost[] = [];
  isLightboxOpen: boolean = false;
  currentImageIndex: number = 0;
  readingProgress = 0;
  readingTime = 0;

  private host = inject(ElementRef<HTMLElement>);
  private cdr = inject(ChangeDetectorRef);
  private injector = inject(Injector);
  private platformId = inject(PLATFORM_ID);
  private revealObserver: IntersectionObserver | null = null;

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private seo = inject(SeoService);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const post = findBlogPost(params['id']);
      this.blogPost = post ? { ...post, ...BLOG_CONTENTS[post.slug] } : null;

      if (this.blogPost) {
        this.updateMetaTags();
        this.readingTime = this.estimateReadingTime(this.blogPost.contenido);

        const sameCategory = BLOG_POSTS.filter(
          (post) =>
            post.categoria === this.blogPost!.categoria &&
            post.id !== this.blogPost!.id
        );
        this.relatedPosts = sameCategory.slice(0, 3);
        if (this.relatedPosts.length < 3) {
          const fillers = BLOG_POSTS.filter(
            (post) =>
              post.id !== this.blogPost!.id &&
              !this.relatedPosts.includes(post)
          );
          this.relatedPosts = [
            ...this.relatedPosts,
            ...fillers.slice(0, 3 - this.relatedPosts.length),
          ];
        }

        this.cdr.markForCheck();
        afterNextRender(() => this.observeReveals(), { injector: this.injector });
      }
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    queueMicrotask(() => this.observeReveals());
  }

  /**
   * Observa los .js-reveal que aún no se han mostrado. Angular recrea elementos al
   * pasar de una noticia a otra, y los nuevos nacen con opacity: 0: sin esto se quedan invisibles.
   */
  private observeReveals(): void {
    const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll(
      '.js-reveal:not(.is-visible)'
    );
    nodes.forEach((el) => this.revealObserver?.observe(el));
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isBrowser) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      (document.documentElement.scrollHeight || 0) -
      (document.documentElement.clientHeight || 0);
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (Math.abs(progress - this.readingProgress) > 0.5) {
      this.readingProgress = progress;
      this.cdr.markForCheck();
    }
  }

  /**
   * Estimates reading time in minutes based on plain text length.
   * Strips HTML tags and uses ~200 WPM as the base rate.
   */
  private estimateReadingTime(htmlContent: string): number {
    if (!htmlContent) return 1;
    const plain = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = plain.split(' ').filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  private updateMetaTags(): void {
    if (!this.blogPost) return;

    this.seo.update({
      fullTitle: `${this.blogPost.tituloSeo} | ${SeoService.SHORT_BRAND}`,
      title: this.blogPost.titulo,
      description: this.blogPost.metaDescripcion || this.blogPost.excerpt,
      path: `/blog/${this.blogPost.slug}`,
      image: this.blogPost.imagen,
      imageAlt: this.blogPost.titulo,
      keywords: this.blogPost.keywords,
      type: 'article',
    });
  }

  getWhatsAppShareUrl(): string {
    if (!this.blogPost) return '#';
    if (!this.isBrowser) return '#';
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Mira esta publicación: ${this.blogPost.titulo}`);
    return `https://api.whatsapp.com/send?text=${text}%20${url}`;
  }

  getFacebookShareUrl(): string {
    if (!this.blogPost) return '#';
    if (!this.isBrowser) return '#';
    const url = encodeURIComponent(window.location.href);
    return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  }

  getTwitterShareUrl(): string {
    if (!this.blogPost) return '#';
    if (!this.isBrowser) return '#';
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(this.blogPost.titulo);
    return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
  }

  copyLink(): void {
    if (!this.isBrowser) return;
    const href = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(href).catch(() => {});
    }
  }

  openLightbox(index: number): void {
    this.currentImageIndex = index;
    this.isLightboxOpen = true;
    if (this.isBrowser) {
      document.documentElement.classList.add('is-nav-locked');
      document.addEventListener('keydown', this.handleKeyDown);
    }
    this.cdr.markForCheck();
  }

  closeLightbox(): void {
    this.isLightboxOpen = false;
    if (this.isBrowser) {
      document.documentElement.classList.remove('is-nav-locked');
      document.removeEventListener('keydown', this.handleKeyDown);
    }
    this.cdr.markForCheck();
  }

  nextImage(): void {
    if (
      this.blogPost?.galeria &&
      this.currentImageIndex < this.blogPost.galeria.length - 1
    ) {
      this.currentImageIndex++;
      this.cdr.markForCheck();
    }
  }

  previousImage(): void {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.cdr.markForCheck();
    }
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.isLightboxOpen) return;
    switch (event.key) {
      case 'Escape':
        this.closeLightbox();
        break;
      case 'ArrowLeft':
        this.previousImage();
        break;
      case 'ArrowRight':
        this.nextImage();
        break;
    }
  };

  ngOnDestroy(): void {
    if (this.isBrowser) {
      document.removeEventListener('keydown', this.handleKeyDown);
      document.documentElement.classList.remove('is-nav-locked');
    }
    this.revealObserver?.disconnect();
  }
}
