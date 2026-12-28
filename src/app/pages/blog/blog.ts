import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Injector,
  OnDestroy,
  afterNextRender,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { normalizeText } from '../../shared/normalize-text';
import { BLOG_POSTS, BlogPost } from './data/blog-posts';

interface CategoryMeta {
  key: string;
  label: string;
  count: number;
}

@Component({
  selector: 'app-blog',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blog implements AfterViewInit, OnDestroy {
  readonly blogPosts = BLOG_POSTS;

  searchQuery = '';
  selectedCategory = 'todas';

  private host = inject(ElementRef<HTMLElement>);
  private cdr = inject(ChangeDetectorRef);
  private injector = inject(Injector);
  private revealObserver: IntersectionObserver | null = null;

  get categories(): CategoryMeta[] {
    const counts = new Map<string, number>();
    for (const p of this.blogPosts) {
      counts.set(p.categoria, (counts.get(p.categoria) ?? 0) + 1);
    }
    const all: CategoryMeta = {
      key: 'todas',
      label: 'Todas',
      count: this.blogPosts.length,
    };
    const list: CategoryMeta[] = Array.from(counts.entries())
      .map(([label, count]) => ({ key: label.toLowerCase(), label, count }))
      .sort((a, b) => b.count - a.count);
    return [all, ...list];
  }

  get filteredPosts(): BlogPost[] {
    const words = normalizeText(this.searchQuery).split(/\s+/).filter(Boolean);
    return this.blogPosts.filter((p) => {
      const matchesCategory =
        this.selectedCategory === 'todas' ||
        p.categoria.toLowerCase() === this.selectedCategory;
      if (!matchesCategory) return false;
      if (words.length === 0) return true;
      const text = normalizeText(
        [p.titulo, p.excerpt, p.categoria, p.autor ?? '', ...(p.tags ?? [])].join(' ')
      );
      return words.every((word) => text.includes(word));
    });
  }

  get featuredPost(): BlogPost | null {
    return this.filteredPosts[0] ?? null;
  }

  get recentPosts(): BlogPost[] {
    return this.filteredPosts.slice(1);
  }

  get facts() {
    return [
      { value: this.blogPosts.length.toString(), label: 'Publicaciones' },
      { value: (this.categories.length - 1).toString(), label: 'Categorías editoriales' },
      { value: 'Siempre', label: 'Comunidad activa' },
    ];
  }

  onSelectCategory(key: string) {
    this.selectedCategory = key;
    this.onFiltersChanged();
  }

  onClearFilters() {
    this.searchQuery = '';
    this.selectedCategory = 'todas';
    this.onFiltersChanged();
  }

  private onFiltersChanged(): void {
    this.cdr.markForCheck();
    afterNextRender(() => this.observeReveals(), { injector: this.injector });
  }

  /**
   * Observa los .js-reveal que aún no se han mostrado. Angular recrea elementos al
   * filtrar, y los nuevos nacen con opacity: 0: sin esto se quedan invisibles.
   */
  private observeReveals(): void {
    const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll(
      '.js-reveal:not(.is-visible)'
    );
    nodes.forEach((el) => this.revealObserver?.observe(el));
  }

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    this.observeReveals();
  }

  ngOnDestroy() {
    this.revealObserver?.disconnect();
  }
}
