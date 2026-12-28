import {
  Component,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADMISION } from '../../shared/site-config';

/* ──────────────────────────────────────────────
   TYPES
   ────────────────────────────────────────────── */
interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  resolution: string;
  nivel: string;
}

interface Pilar {
  index: string;
  title: string;
  description: string;
}

interface Fact {
  value: string;
  label: string;
}

@Component({
  selector: 'app-historia',
  imports: [RouterLink],
  templateUrl: './historia.html',
  styleUrl: './historia.css',
})
export class Historia implements AfterViewInit, OnDestroy {
  readonly admisionAnio = ADMISION.anio;

  /* ──────────────────────────────────────────────
     HERO STATS
     ────────────────────────────────────────────── */
  heroStats: Fact[] = [
    { value: '30+', label: 'Años de trayectoria' },
    { value: 'III', label: 'Niveles educativos' },
    { value: 'MINEDU', label: 'Reconocimiento oficial' },
  ];

  /* ──────────────────────────────────────────────
     INSTITUTIONAL FACTS (bajo la sección de orígenes)
     ────────────────────────────────────────────── */
  institutionalFacts: Fact[] = [
    { value: '1993', label: 'Año de fundación' },
    { value: 'Abancay', label: 'Apurímac · Perú' },
    { value: 'RD 0219', label: 'Reconocimiento inicial' },
    { value: 'ACLSC', label: 'Promotora institucional' },
  ];

  /* ──────────────────────────────────────────────
     TIMELINE — Trayectoria institucional
     ────────────────────────────────────────────── */
  timeline: TimelineEntry[] = [
    {
      year: '1993',
      title: 'Fundación y Nivel Inicial',
      description:
        'Nace la Asociación Civil Laura de Santa Catalina, promovida por un grupo de personalidades y profesores de Abancay. Ese mismo año obtiene el reconocimiento oficial del Ministerio de Educación para el Nivel Inicial.',
      resolution: 'RD Nº 0219 – 1993 – DREA',
      nivel: 'Inicial',
    },
    {
      year: '1999',
      title: 'Ampliación al Nivel Primaria',
      description:
        'Seis años después, la institución amplía formalmente su servicio educativo al Nivel Primaria, consolidando una propuesta académica continua desde los primeros años de escolaridad.',
      resolution: 'RD Nº 0685 – 1999 – DREA',
      nivel: 'Primaria',
    },
    {
      year: '2007',
      title: 'Ampliación al Nivel Secundaria',
      description:
        'Se completa la oferta educativa con el Nivel Secundaria, articulando una trayectoria integral desde Inicial hasta Secundaria y preparando a nuestros estudiantes para la vida universitaria.',
      resolution: 'RD Nº 0180 – 2007 – DREA',
      nivel: 'Secundaria',
    },
  ];

  /* ──────────────────────────────────────────────
     PILARES DE LA MISIÓN
     ────────────────────────────────────────────── */
  pilares: Pilar[] = [
    {
      index: '01',
      title: 'Educación personalizada',
      description:
        'Acompañamos a cada estudiante de manera individualizada, reconociendo sus necesidades, talentos y potencialidades únicas.',
    },
    {
      index: '02',
      title: 'Valores de Laura Montoya Upegui',
      description:
        'Formamos en virtudes humanas inspiradas en el testimonio de la Beata Laura Montoya Upegui, verdadero modelo de vida y entrega.',
    },
    {
      index: '03',
      title: 'Proyecto curricular propio',
      description:
        'Diseñado para responder a las exigencias del mundo moderno y a las necesidades reales de aprendizaje de nuestros estudiantes.',
    },
  ];

  /* ──────────────────────────────────────────────
     LEGADO STATS
     ────────────────────────────────────────────── */
  legadoStats: Fact[] = [
    { value: '3', label: 'Décadas de servicio educativo' },
    { value: '3', label: 'Niveles formativos articulados' },
    { value: '1', label: 'Comunidad educativa unida' },
  ];

  /* ──────────────────────────────────────────────
     REVEAL ANIMATIONS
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
