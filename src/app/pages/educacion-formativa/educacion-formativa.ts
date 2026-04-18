import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Pillar {
  num: string;
  title: string;
  text: string;
}

interface Competencia {
  title: string;
  text: string;
}

@Component({
  selector: 'app-educacion-formativa',
  imports: [RouterLink, CommonModule],
  templateUrl: './educacion-formativa.html',
  styleUrl: './educacion-formativa.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducacionFormativa implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: 'ABP', label: 'Metodología activa' },
    { value: '360°', label: 'Formación integral' },
    { value: 'XXI', label: 'Competencias del siglo' },
  ];

  readonly abpBenefits = [
    'El pensamiento crítico',
    'El trabajo en equipo',
    'La creatividad y la innovación',
    'La reflexión',
    'El aprendizaje autónomo en casa',
  ];

  readonly pillars: Pillar[] = [
    {
      num: '01',
      title: 'Metodologías activas',
      text: 'Promueven el aprendizaje significativo y la participación activa de los estudiantes como protagonistas de su proceso educativo.',
    },
    {
      num: '02',
      title: 'Proyectos interdisciplinarios',
      text: 'Conectan el conocimiento con la realidad, permitiendo a los estudiantes ver la aplicación práctica de lo aprendido.',
    },
    {
      num: '03',
      title: 'Evaluación formativa',
      text: 'Guía el proceso de aprendizaje de manera continua, permitiendo ajustes y mejoras constantes en el camino.',
    },
    {
      num: '04',
      title: 'Tecnología educativa',
      text: 'Integrada para potenciar el aprendizaje y desarrollar competencias digitales clave del siglo XXI.',
    },
    {
      num: '05',
      title: 'Acompañamiento personalizado',
      text: 'Reconoce las fortalezas de cada estudiante y proporciona apoyo individualizado para su desarrollo integral.',
    },
  ];

  readonly competencias: Competencia[] = [
    {
      title: 'Competencias académicas',
      text: 'Desarrollo sólido en todas las áreas del conocimiento con profundidad y rigor científico, preparando para estudios superiores.',
    },
    {
      title: 'Habilidades socioemocionales',
      text: 'Inteligencia emocional, autoconocimiento, empatía y habilidades de comunicación interpersonal.',
    },
    {
      title: 'Pensamiento crítico',
      text: 'Capacidad de analizar, evaluar y sintetizar información para tomar decisiones fundamentadas.',
    },
    {
      title: 'Aprendizaje autónomo',
      text: 'Hábitos de estudio, gestión del tiempo y capacidad para aprender de manera independiente y permanente.',
    },
  ];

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
