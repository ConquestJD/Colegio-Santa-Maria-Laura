import {
  Component,
  OnDestroy,
  ElementRef,
  AfterViewInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/* Sub-components kept / reused */
import { HeroVideo } from './components/hero-video/hero-video';
import { AfiliacionesMarquee } from './components/afiliaciones-marquee/afiliaciones-marquee';
import { ADMISION } from '../../shared/site-config';

/* ──────────────────────────────────────────────
   TYPES
   ────────────────────────────────────────────── */
interface Pillar {
  index: string;
  title: string;
  description: string;
}

interface Nivel {
  numeral: string;
  nombre: string;
  rango: string;
  descripcion: string;
  features: string[];
  image: string;
  link: string;
}

interface Diferenciador {
  icon: string;
  title: string;
  description: string;
}

interface AdmisionStep {
  index: string;
  title: string;
  description: string;
}

interface InstitutionalFact {
  value: string;
  label: string;
}

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, HeroVideo, AfiliacionesMarquee],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements AfterViewInit, OnDestroy {
  /* ── Admission campaign ── */
  readonly admisionAnio = ADMISION.anio;
  readonly admissionDeadline = ADMISION.cierre;

  /* ──────────────────────────────────────────────
     INSTITUTIONAL FACTS (intro band)
     ────────────────────────────────────────────── */
  facts: InstitutionalFact[] = [
    { value: '1993', label: 'Año de fundación' },
    { value: 'MINEDU', label: 'Reconocimiento oficial' },
    { value: 'I · II · III', label: 'Niveles educativos' },
    { value: 'Abancay', label: 'Apurímac — Perú' },
  ];

  /* ──────────────────────────────────────────────
     PILARES EDUCATIVOS
     ────────────────────────────────────────────── */
  pilares: Pillar[] = [
    {
      index: '01',
      title: 'Excelencia académica',
      description:
        'Un programa curricular riguroso y actualizado, orientado al pensamiento crítico, la investigación y la preparación universitaria.',
    },
    {
      index: '02',
      title: 'Formación en valores',
      description:
        'Inspirados en el legado de la Beata Laura Montoya Upegui, cultivamos la fe, la integridad y el compromiso con la comunidad.',
    },
    {
      index: '03',
      title: 'Acompañamiento personalizado',
      description:
        'Cada estudiante es reconocido en su individualidad. Docentes, tutores y equipo psicopedagógico trabajan en conjunto.',
    },
    {
      index: '04',
      title: 'Innovación educativa',
      description:
        'Metodologías activas, tecnología aplicada y un ambiente de aprendizaje que prepara para los retos del siglo XXI.',
    },
  ];

  /* ──────────────────────────────────────────────
     NIVELES EDUCATIVOS
     ────────────────────────────────────────────── */
  niveles: Nivel[] = [
    {
      numeral: 'I',
      nombre: 'Inicial',
      rango: '3 – 5 años',
      descripcion:
        'El primer encuentro con el aprendizaje en un entorno seguro, afectivo y estimulante, diseñado para despertar la curiosidad y sentar bases firmes.',
      features: [
        'Ambientes pensados para la exploración guiada',
        'Estimulación temprana especializada',
        'Desarrollo socioemocional y lenguaje',
        'Tránsito armónico hacia la primaria',
      ],
      image: '/assets/inicio/inicio-inicial.webp',
      link: '/niveles/inicial',
    },
    {
      numeral: 'II',
      nombre: 'Primaria',
      rango: '6 – 11 años',
      descripcion:
        'Consolidamos hábitos de estudio, pensamiento lógico y valores humanos. Una etapa que construye el carácter académico y personal de nuestros estudiantes.',
      features: [
        'Currículo académico riguroso',
        'Formación cristiana y ciudadana',
        'Desarrollo de competencias comunicativas',
        'Preparación sólida para la secundaria',
      ],
      image: '/assets/inicio/inicio-primaria.webp',
      link: '/niveles/primaria',
    },
    {
      numeral: 'III',
      nombre: 'Secundaria',
      rango: '12 – 16 años',
      descripcion:
        'Preparación integral para la universidad y la vida profesional, con exigencia académica, orientación vocacional y liderazgo con sentido ético.',
      features: [
        'Preparación universitaria avanzada',
        'Orientación vocacional personalizada',
        'Programas de liderazgo y proyección social',
        'Alta tasa de ingreso universitario',
      ],
      image: '/assets/inicio/inicio-secundaria.webp',
      link: '/niveles/secundaria',
    },
  ];

  /* ──────────────────────────────────────────────
     DIFERENCIADORES
     ────────────────────────────────────────────── */
  diferenciadores: Diferenciador[] = [
    {
      icon: 'M12 2a5 5 0 0 1 5 5v3h1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h1V7a5 5 0 0 1 5-5Zm3 8V7a3 3 0 0 0-6 0v3h6Z',
      title: 'Reconocimiento oficial',
      description:
        'Institución autorizada por el Ministerio de Educación del Perú, con trayectoria reconocida en la región Apurímac.',
    },
    {
      icon: 'M12 3 2 8l10 5 10-5-10-5Zm0 8L2 6v6l10 5 10-5V6l-10 5Zm0 6L4 13v2a8 8 0 0 0 16 0v-2l-8 4Z',
      title: 'Docentes calificados',
      description:
        'Un cuerpo docente formado, vocacional y en constante actualización pedagógica al servicio de cada estudiante.',
    },
    {
      icon: 'M3 21V9l9-6 9 6v12h-6v-7h-6v7H3Z',
      title: 'Infraestructura moderna',
      description:
        'Aulas, laboratorios y espacios deportivos diseñados para una experiencia educativa completa, segura y actualizada.',
    },
    {
      icon: 'M12 2 2 7v6c0 5 4 9 10 11 6-2 10-6 10-11V7L12 2Zm-1 15-4-4 1.4-1.4L11 14.2l5.6-5.6L18 10l-7 7Z',
      title: 'Formación integral',
      description:
        'Academia, arte, deporte, espiritualidad y acompañamiento emocional: una propuesta que forma personas, no solo alumnos.',
    },
  ];

  /* ──────────────────────────────────────────────
     ADMISIÓN — STEPS
     ────────────────────────────────────────────── */
  admisionSteps: AdmisionStep[] = [
    {
      index: '01',
      title: 'Informes iniciales',
      description:
        'Solicita información sobre niveles, vacantes disponibles y el calendario del proceso.',
    },
    {
      index: '02',
      title: 'Visita guiada',
      description:
        'Agenda una visita al campus para conocer nuestras instalaciones y propuesta educativa.',
    },
    {
      index: '03',
      title: 'Entrevista familiar',
      description:
        'Un encuentro cercano con dirección académica para alinear expectativas y proyecto educativo.',
    },
    {
      index: '04',
      title: 'Matrícula',
      description:
        'Formaliza el ingreso de tu hijo(a) a la comunidad educativa Santa María Laura.',
    },
  ];

  /* ──────────────────────────────────────────────
     AFILIACIONES
     ────────────────────────────────────────────── */
  afiliaciones = [
    { nombre: 'DREA Apurímac', logo: '/assets/inicio/afiliaciones/drea-apurimac.png' },
    { nombre: 'Ministerio de Educación de Perú', logo: '/assets/inicio/afiliaciones/logo-minedu.png' },
    { nombre: 'Perú Educa', logo: '/assets/inicio/afiliaciones/peruEducaca1.webp' },
    { nombre: 'UGEL Abancay', logo: '/assets/inicio/afiliaciones/ugel.png' },
    { nombre: 'Cienciano Filial SML', logo: '/assets/inicio/afiliaciones/cienciano-filial-sml-2023.png' },
    { nombre: 'Languages for Future SML', logo: '/assets/inicio/afiliaciones/languages-for-future-sml-2023.png' },
    { nombre: 'Certificación', logo: '/assets/inicio/afiliaciones/images.jpg' },
  ];

  /* ──────────────────────────────────────────────
     REVEAL ANIMATIONS (class-based, observer driven)
     ────────────────────────────────────────────── */
  private host = inject(ElementRef<HTMLElement>);
  private revealObserver: IntersectionObserver | null = null;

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
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll('.js-reveal');
    nodes.forEach((el) => this.revealObserver?.observe(el));
  }

  ngOnDestroy() {
    this.revealObserver?.disconnect();
  }
}
