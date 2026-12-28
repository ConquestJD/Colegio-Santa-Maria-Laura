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

interface BlogPost {
  id: string;
  slug: string;
  titulo: string;
  categoria: string;
  fecha: string;
  imagen: string;
  excerpt: string;
  autor?: string;
  metaDescripcion?: string;
  keywords?: string[];
}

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
  readonly blogPosts: BlogPost[] = [
    {
      id: 'dia-internacional-educacion',
      slug: 'dia-internacional-educacion-24-enero',
      titulo: 'Día Internacional de la Educación — 24 de Enero',
      categoria: 'Efemérides',
      fecha: '24 Enero, 2026',
      imagen: '/assets/blog/dia_internacional_de_la_educacion.jpg',
      excerpt:
        'El Colegio Santa María Laura se une a la celebración mundial del Día Internacional de la Educación, reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa.',
      autor: 'Dirección Académica',
    },
    {
      id: 'segundo-dia-logro',
      slug: 'segundo-dia-logro-colegio-santa-maria-laura',
      titulo: '2° Día del Logro: Celebrando los aprendizajes de nuestros estudiantes',
      categoria: 'Eventos',
      fecha: '15 Diciembre, 2025',
      imagen: '/assets/blog/2_dia_del_logro.jpg',
      excerpt:
        'El Segundo Día del Logro fue una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias desarrolladas durante el año escolar.',
      autor: 'Dirección Académica',
    },
    {
      id: 'campana-navidad-laureana-solidaria',
      slug: 'campana-navidad-laureana-solidaria',
      titulo: 'Campaña Navidad Laureana Solidaria: compartiendo alegría y esperanza',
      categoria: 'Valores',
      fecha: '20 Diciembre, 2025',
      imagen: '/assets/blog/campana_navidad_laureana_solidaria.jpg',
      excerpt:
        'Nuestra comunidad educativa se unió en la Campaña Navidad Laureana Solidaria, llevando alegría, esperanza y apoyo a familias necesitadas de nuestra comunidad.',
      autor: 'Área de Formación',
    },
    {
      id: 'conmemoracion-batalla-ayacucho',
      slug: 'conmemoracion-batalla-ayacucho',
      titulo: 'Conmemoración de la Batalla de Ayacucho: honrando nuestra historia',
      categoria: 'Efemérides',
      fecha: '9 Diciembre, 2025',
      imagen: '/assets/blog/conmemoracion_batalla_ayacucho.jpg',
      excerpt:
        'Conmemoramos la Batalla de Ayacucho, fecha histórica que marcó la independencia de América. Nuestros estudiantes reflexionaron sobre el valor, la libertad y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
    },
    {
      id: 'dia-inmaculada-concepcion',
      slug: 'dia-inmaculada-concepcion',
      titulo: 'Día de la Inmaculada Concepción: celebrando nuestra fe',
      categoria: 'Religioso',
      fecha: '8 Diciembre, 2025',
      imagen: '/assets/blog/dia_de_la_inmaculada_concepcion.jpg',
      excerpt:
        'Celebramos el Día de la Inmaculada Concepción, una fecha especial que nos invita a reflexionar sobre los valores cristianos y la fe que guía nuestra institución.',
      autor: 'Área de Formación Religiosa',
    },
    {
      id: 'batalla-tarapaca',
      slug: 'batalla-tarapaca',
      titulo: 'Batalla de Tarapacá: recordando el heroísmo peruano',
      categoria: 'Efemérides',
      fecha: '27 Noviembre, 2025',
      imagen: '/assets/blog/batalla_tarapaca.jpg',
      excerpt:
        'Conmemoramos la Batalla de Tarapacá, recordando el heroísmo y valentía de nuestros héroes peruanos. Una oportunidad para fortalecer el amor patrio y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
    },
    {
      id: 'dia-derechos-nino',
      slug: 'dia-derechos-nino',
      titulo: 'Día de los Derechos del Niño: protegiendo y promoviendo los derechos de la infancia',
      categoria: 'Efemérides',
      fecha: '20 Noviembre, 2025',
      imagen: '/assets/blog/dia_de_los_derechos_del_nino.jpg',
      excerpt:
        'Celebramos el Día de los Derechos del Niño, promoviendo la conciencia sobre los derechos fundamentales de la infancia y la importancia de proteger y respetar a todos los niños.',
      autor: 'Área de Formación',
    },
    {
      id: 'dia-educacion-primaria',
      slug: 'dia-educacion-primaria',
      titulo: 'Día de la Educación Primaria: reconociendo la base de la formación',
      categoria: 'Efemérides',
      fecha: '17 Noviembre, 2025',
      imagen: '/assets/blog/dia_educacion_primaria.jpg',
      excerpt:
        'Celebramos el Día de la Educación Primaria, reconociendo la importancia fundamental de esta etapa como base sólida para el desarrollo integral de nuestros estudiantes.',
      autor: 'Nivel Primaria',
    },
    {
      id: 'dia-internacional-violencia-acoso-escolar',
      slug: 'dia-internacional-violencia-acoso-escolar',
      titulo: 'Día Internacional contra la Violencia y el Acoso Escolar',
      categoria: 'Efemérides',
      fecha: '5 Noviembre, 2025',
      imagen: '/assets/blog/dia_contra_violencia_acoso_escolar.jpg',
      excerpt:
        'Reafirmamos nuestro compromiso de crear ambientes seguros, respetuosos e inclusivos para todos nuestros estudiantes, libres de violencia y acoso escolar.',
      autor: 'Área de Convivencia Escolar',
    },
    {
      id: 'aniversario-151-abancay',
      slug: 'aniversario-151-abancay',
      titulo: 'Feliz 151° Aniversario, querida ciudad de Abancay',
      categoria: 'Efemérides',
      fecha: '3 Noviembre, 2025',
      imagen: '/assets/blog/feliz_151_aniversario_abancay.jpg',
      excerpt:
        'Celebramos con orgullo el 151° aniversario de nuestra querida ciudad de Abancay. Actividades que honran la historia y cultura de nuestra ciudad.',
      autor: 'Dirección',
    },
    {
      id: 'importancia-comer-familia',
      slug: 'importancia-comer-familia',
      titulo: 'La importancia de comer en familia: fortaleciendo vínculos y valores',
      categoria: 'Formación',
      fecha: '28 Octubre, 2025',
      imagen: '/assets/blog/importancia_comer_en_familia.jpg',
      excerpt:
        'Reflexionamos sobre la importancia de compartir las comidas en familia, un momento que fortalece vínculos afectivos, transmite valores y crea recuerdos duraderos.',
      autor: 'Orientación Familiar',
    },
    {
      id: 'dia-todos-santos',
      slug: 'dia-todos-santos',
      titulo: 'Día de Todos los Santos: recordando a nuestros seres queridos',
      categoria: 'Religioso',
      fecha: '1 Noviembre, 2025',
      imagen: '/assets/blog/dia_todos_los_santos.jpg',
      excerpt:
        'Recordamos y honramos a nuestros seres queridos que han partido, reflexionando sobre la vida, la memoria y los valores que nos legaron.',
      autor: 'Área de Formación Religiosa',
    },
    {
      id: 'serenata-laureana',
      slug: 'serenata-laureana',
      titulo: 'Serenata Laureana: una noche de música, arte y tradición',
      categoria: 'Eventos',
      fecha: '25 Octubre, 2025',
      imagen: '/assets/blog/serenata_laureana.jpg',
      excerpt:
        'La Serenata Laureana fue una noche llena de música, arte y tradición. Nuestros estudiantes demostraron su talento en una celebración que unió a toda la comunidad.',
      autor: 'Área de Cultura',
    },
    {
      id: 'aniversario-32-colegio',
      slug: 'aniversario-32-colegio-21-octubre-2025',
      titulo: 'Feliz aniversario, querido colegio: 32 años — 21 de Octubre 2025',
      categoria: 'Efemérides',
      fecha: '21 Octubre, 2026',
      imagen: '/assets/blog/Feliz_Aniversario_querido_colegio.jpg',
      excerpt:
        'Celebramos con gran alegría el 32° aniversario de nuestro querido Colegio Santa María Laura. Tres décadas formando estudiantes íntegros, responsables y comprometidos.',
      autor: 'Dirección',
    },
    {
      id: 'dia-mundial-salud-mental',
      slug: 'dia-mundial-salud-mental',
      titulo: 'Día Mundial de la Salud Mental: cuidando el bienestar integral',
      categoria: 'Efemérides',
      fecha: '10 Octubre, 2025',
      imagen: '/assets/blog/dia_mundia_salud_mental.jpg',
      excerpt:
        'Reflexionamos sobre la importancia del bienestar emocional y psicológico de nuestros estudiantes, promoviendo espacios de apoyo y acompañamiento.',
      autor: 'Área Psicopedagógica',
    },
    {
      id: 'conmemoracion-combate-angamos',
      slug: 'conmemoracion-combate-angamos',
      titulo: 'Conmemoración del Combate de Angamos: honrando a nuestros héroes navales',
      categoria: 'Efemérides',
      fecha: '8 Octubre, 2025',
      imagen: '/assets/blog/conmemoracion_batalla_angamos.jpg',
      excerpt:
        'Conmemoramos el Combate de Angamos, recordando el heroísmo del Almirante Miguel Grau y todos los héroes navales peruanos que defendieron nuestra patria con honor.',
      autor: 'Área de Ciencias Sociales',
    },
  ];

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
    const q = this.searchQuery.trim().toLowerCase();
    return this.blogPosts.filter((p) => {
      const matchesCategory =
        this.selectedCategory === 'todas' ||
        p.categoria.toLowerCase() === this.selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.titulo.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q) ||
        (p.autor ?? '').toLowerCase().includes(q)
      );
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
