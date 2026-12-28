import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { scrollToSection } from '../../shared/scroll-to-section';
import { whatsappUrl } from '../../shared/site-config';

interface Zone {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  category: ZoneCategory;
  pedagogia: string;
}

type ZoneCategory =
  | 'academicos'
  | 'inicial'
  | 'tecnologia'
  | 'comunes'
  | 'administrativos';

interface CategoryMeta {
  key: ZoneCategory | 'todos';
  label: string;
  count: number;
}

interface SecurityPillar {
  num: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-infraestructura',
  imports: [CommonModule, RouterLink],
  templateUrl: './infraestructura.html',
  styleUrl: './infraestructura.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Infraestructura implements AfterViewInit, OnDestroy {
  readonly scrollToSection = scrollToSection;
  readonly visitaUrl = whatsappUrl(
    'Hola Colegio Santa María Laura, quiero agendar una visita para conocer el colegio.'
  );

  readonly facts = [
    { value: '12', label: 'Ambientes institucionales' },
    { value: '3', label: 'Niveles educativos' },
    { value: '32', label: 'Años de trayectoria' },
    { value: '100%', label: 'Espacios seguros' },
  ];

  readonly zones: Zone[] = [
    {
      id: 'campus',
      num: '01',
      title: 'Campus escolar',
      description:
        'Un campus amplio con áreas verdes, espacios de circulación generosos y una infraestructura moderna pensada para acoger la vida académica, formativa y recreativa del colegio.',
      image: '/assets/infraestructura/infrasetructura-campus-escolar.webp',
      category: 'comunes',
      pedagogia: 'Amplitud · Seguridad · Ambiente institucional',
    },
    {
      id: 'entrada',
      num: '02',
      title: 'Entrada principal',
      description:
        'Acceso diseñado con criterios de seguridad y hospitalidad: áreas de recepción, control de ingreso y una primera impresión que refleja el carácter institucional del colegio.',
      image: '/assets/infraestructura/infraestructura-entrada-principal.webp',
      category: 'comunes',
      pedagogia: 'Control de acceso · Recepción · Primera impresión',
    },
    {
      id: 'aulas-modernas',
      num: '03',
      title: 'Aulas modernas',
      description:
        'Espacios amplios, bien iluminados y equipados con tecnología interactiva, pizarras digitales y mobiliario ergonómico, diseñados para facilitar el aprendizaje activo y colaborativo.',
      image: '/assets/infraestructura/infraestructura-aulas-modernas.webp',
      category: 'academicos',
      pedagogia: 'Aprendizaje activo · Tecnología educativa',
    },
    {
      id: 'aulas-adecuadas',
      num: '04',
      title: 'Aulas adecuadas por nivel',
      description:
        'Ambientes pensados específicamente para cada etapa: iluminación natural optimizada, climatización y recursos ajustados a la edad y al tipo de aprendizaje de cada grado.',
      image: '/assets/infraestructura/infraestructura-aulas-adecuadas.webp',
      category: 'academicos',
      pedagogia: 'Pedagogía por etapa · Confort de aprendizaje',
    },
    {
      id: 'informatica',
      num: '05',
      title: 'Aula de informática',
      description:
        'Laboratorio de cómputo con equipos de última generación, software educativo especializado y conexión de alta velocidad para desarrollar competencias digitales del siglo XXI.',
      image: '/assets/infraestructura/infraestructura-aula-informatica-moderna.webp',
      category: 'tecnologia',
      pedagogia: 'Competencias digitales · Pensamiento computacional',
    },
    {
      id: 'inicial',
      num: '06',
      title: 'Nivel Inicial',
      description:
        'Ambientes diseñados especialmente para los más pequeños, con áreas de juego, aprendizaje y descanso que acompañan el desarrollo psicomotriz, afectivo y cognitivo de la primera infancia.',
      image: '/assets/infraestructura/infraestructura-nivel-inicial.webp',
      category: 'inicial',
      pedagogia: 'Primera infancia · Aprendizaje lúdico',
    },
    {
      id: 'juegos',
      num: '07',
      title: 'Área de juegos infantil',
      description:
        'Zona de recreación segura que estimula la creatividad, el desarrollo motor grueso y la interacción social durante los momentos de esparcimiento de nuestros estudiantes.',
      image: '/assets/infraestructura/infraestructura-area-de-juegos-infantil.webp',
      category: 'inicial',
      pedagogia: 'Juego estructurado · Socialización',
    },
    {
      id: 'modulos',
      num: '08',
      title: 'Módulos educativos',
      description:
        'Espacios modulares organizados por áreas académicas que facilitan la especialización docente, el trabajo colaborativo y el uso eficiente de los recursos pedagógicos.',
      image: '/assets/infraestructura/infraestructura-modulos.webp',
      category: 'academicos',
      pedagogia: 'Especialización · Trabajo por áreas',
    },
    {
      id: 'mobiliario',
      num: '09',
      title: 'Mobiliario escolar',
      description:
        'Equipamiento ergonómico y funcional seleccionado para garantizar la comodidad del estudiante, adaptado a las necesidades de cada nivel educativo y tipo de actividad.',
      image: '/assets/infraestructura/infraestructura-moviliario.webp',
      category: 'academicos',
      pedagogia: 'Ergonomía · Confort durante toda la jornada',
    },
    {
      id: 'interior',
      num: '10',
      title: 'Interior del colegio',
      description:
        'Pasillos y ambientes interiores con iluminación natural, ventilación adecuada y una ambientación sobria que crea un entorno acogedor para el aprendizaje y la convivencia.',
      image: '/assets/infraestructura/infraestructura-interior-del-colegio.webp',
      category: 'comunes',
      pedagogia: 'Ambientación institucional · Convivencia',
    },
    {
      id: 'exteriores',
      num: '11',
      title: 'Exteriores del colegio',
      description:
        'Jardines, patios y espacios abiertos que permiten actividades al aire libre, recreación organizada y el contacto con la naturaleza como parte de la formación integral.',
      image: '/assets/infraestructura/infraestructura-exteriores-del-colegio.webp',
      category: 'comunes',
      pedagogia: 'Naturaleza · Actividad al aire libre',
    },
    {
      id: 'administrativas',
      num: '12',
      title: 'Oficinas administrativas',
      description:
        'Espacios modernos y funcionales donde el equipo directivo y administrativo atiende las necesidades de estudiantes y familias, garantizando un servicio eficiente y cercano.',
      image: '/assets/infraestructura/infraestructura-oficinas-interior.webp',
      category: 'administrativos',
      pedagogia: 'Gestión institucional · Atención a familias',
    },
  ];

  readonly pillars: SecurityPillar[] = [
    {
      num: '01',
      title: 'Control de acceso',
      text: 'Protocolos de ingreso con identificación, registro de visitantes y personal de seguridad durante toda la jornada escolar.',
    },
    {
      num: '02',
      title: 'Protocolos de emergencia',
      text: 'Planes de evacuación, simulacros periódicos y señalización institucional certificada en todas las áreas del colegio.',
    },
    {
      num: '03',
      title: 'Mantenimiento permanente',
      text: 'Equipo dedicado al cuidado diario de ambientes, mobiliario e instalaciones para preservar las condiciones óptimas de uso.',
    },
    {
      num: '04',
      title: 'Ambientes inclusivos',
      text: 'Accesibilidad, iluminación, ventilación y confort pensados para que cada estudiante se sienta bienvenido y seguro.',
    },
  ];

  activeZoneIndex = 0;
  selectedCategory: ZoneCategory | 'todos' = 'todos';
  isAutoplay = true;

  private autoplayId: ReturnType<typeof setInterval> | null = null;
  private readonly autoplayIntervalMs = 6500;

  private host = inject(ElementRef<HTMLElement>);
  private cdr = inject(ChangeDetectorRef);
  private platformId = inject(PLATFORM_ID);
  private revealObserver: IntersectionObserver | null = null;

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get categories(): CategoryMeta[] {
    const counts = new Map<ZoneCategory, number>();
    for (const z of this.zones) {
      counts.set(z.category, (counts.get(z.category) ?? 0) + 1);
    }
    const labelMap: Record<ZoneCategory, string> = {
      academicos: 'Académicos',
      inicial: 'Inicial y recreación',
      tecnologia: 'Tecnología',
      comunes: 'Comunes',
      administrativos: 'Administrativos',
    };
    const order: ZoneCategory[] = [
      'academicos',
      'inicial',
      'tecnologia',
      'comunes',
      'administrativos',
    ];
    const list: CategoryMeta[] = order
      .filter((key) => counts.has(key))
      .map((key) => ({
        key,
        label: labelMap[key],
        count: counts.get(key) ?? 0,
      }));
    return [
      { key: 'todos', label: 'Todos', count: this.zones.length },
      ...list,
    ];
  }

  get visibleZones(): Zone[] {
    if (this.selectedCategory === 'todos') return this.zones;
    return this.zones.filter((z) => z.category === this.selectedCategory);
  }

  get activeZone(): Zone {
    return this.visibleZones[this.activeZoneIndex] ?? this.zones[0];
  }

  get activeTotal(): number {
    return this.visibleZones.length;
  }

  /** Mosaic layout — assigns a visual size class per index for editorial rhythm. */
  getMosaicClass(index: number): string {
    const pattern = ['is-lg', 'is-md', 'is-md', 'is-tall', 'is-md', 'is-lg'];
    return pattern[index % pattern.length];
  }

  onSelectCategory(key: ZoneCategory | 'todos') {
    this.selectedCategory = key;
    this.activeZoneIndex = 0;
    this.restartAutoplay();
    this.cdr.markForCheck();
  }

  onSelectZone(idx: number) {
    this.activeZoneIndex = idx;
    this.restartAutoplay();
    this.cdr.markForCheck();
  }

  onJumpToZone(zoneId: string) {
    const idx = this.visibleZones.findIndex((z) => z.id === zoneId);
    if (idx >= 0) {
      this.onSelectZone(idx);
      if (this.isBrowser) {
        const el = document.getElementById('recorrido');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      this.selectedCategory = 'todos';
      const globalIdx = this.zones.findIndex((z) => z.id === zoneId);
      this.activeZoneIndex = globalIdx >= 0 ? globalIdx : 0;
      this.restartAutoplay();
      this.cdr.markForCheck();
      if (this.isBrowser) {
        const el = document.getElementById('recorrido');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  onPrev() {
    const total = this.activeTotal;
    if (total === 0) return;
    this.activeZoneIndex = (this.activeZoneIndex - 1 + total) % total;
    this.restartAutoplay();
    this.cdr.markForCheck();
  }

  onNext() {
    const total = this.activeTotal;
    if (total === 0) return;
    this.activeZoneIndex = (this.activeZoneIndex + 1) % total;
    this.restartAutoplay();
    this.cdr.markForCheck();
  }

  toggleAutoplay() {
    this.isAutoplay = !this.isAutoplay;
    if (this.isAutoplay) {
      this.startAutoplay();
    } else {
      this.stopAutoplay();
    }
    this.cdr.markForCheck();
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(e: KeyboardEvent) {
    if (!this.isBrowser) return;
    const stage = document.getElementById('recorrido');
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const inView =
      rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
    if (!inView) return;
    if (e.key === 'ArrowRight') {
      this.onNext();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      this.onPrev();
      e.preventDefault();
    }
  }

  private startAutoplay() {
    if (!this.isBrowser) return;
    this.stopAutoplay();
    this.autoplayId = setInterval(() => {
      const total = this.activeTotal;
      if (total <= 1) return;
      this.activeZoneIndex = (this.activeZoneIndex + 1) % total;
      this.cdr.markForCheck();
    }, this.autoplayIntervalMs);
  }

  private stopAutoplay() {
    if (this.autoplayId !== null) {
      clearInterval(this.autoplayId);
      this.autoplayId = null;
    }
  }

  private restartAutoplay() {
    if (this.isAutoplay) this.startAutoplay();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.startAutoplay();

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
    queueMicrotask(() => {
      const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll('.js-reveal');
      nodes.forEach((el) => this.revealObserver?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    this.revealObserver?.disconnect();
  }
}
