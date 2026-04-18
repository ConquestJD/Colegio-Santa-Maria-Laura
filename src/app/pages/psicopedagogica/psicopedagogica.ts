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

interface Area {
  num: string;
  title: string;
  text: string;
}

interface Servicio {
  title: string;
  text: string;
}

@Component({
  selector: 'app-psicopedagogica',
  imports: [RouterLink, CommonModule],
  templateUrl: './psicopedagogica.html',
  styleUrl: './psicopedagogica.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Psicopedagogica implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '100%', label: 'Acompañamiento permanente' },
    { value: '6', label: 'Áreas de apoyo' },
    { value: '6', label: 'Servicios especializados' },
  ];

  readonly areas: Area[] = [
    {
      num: '01',
      title: 'Apoyo individualizado',
      text: 'Evaluaciones y programas individualizados para alumnos con necesidades educativas especiales, adaptando estrategias y recursos para optimizar su aprendizaje.',
    },
    {
      num: '02',
      title: 'Orientación a padres',
      text: 'Orientación a los padres para comprender y apoyar el desarrollo de sus hijos, con pautas y estrategias para afrontar retos académicos y emocionales.',
    },
    {
      num: '03',
      title: 'Asesoramiento docente',
      text: 'Colaboramos con los docentes para identificar dificultades de aprendizaje en el aula y proporcionamos recursos y estrategias pedagógicas diferenciadas.',
    },
    {
      num: '04',
      title: 'Promoción de la salud mental',
      text: 'Programas y talleres que fomentan el bienestar emocional y la salud mental, promoviendo un ambiente de respeto y tolerancia.',
    },
    {
      num: '05',
      title: 'Integración inclusiva',
      text: 'Trabajo conjunto con el equipo de inclusión para garantizar igualdad de oportunidades y acceso a una educación de calidad.',
    },
    {
      num: '06',
      title: 'Evaluación y seguimiento',
      text: 'Evaluaciones psicopedagógicas periódicas para identificar avances, necesidades y ajustar las estrategias de intervención.',
    },
  ];

  readonly servicios: Servicio[] = [
    {
      title: 'Evaluación psicopedagógica',
      text: 'Evaluaciones exhaustivas que identifican las necesidades educativas de cada estudiante y permiten diseñar planes de intervención.',
    },
    {
      title: 'Apoyo en dificultades de aprendizaje',
      text: 'Estrategias y materiales pedagógicos adaptados a las necesidades individuales de los alumnos con dificultades en el aprendizaje.',
    },
    {
      title: 'Asesoramiento a padres',
      text: 'Sesiones individuales o grupales para abordar preocupaciones sobre el desarrollo y rendimiento académico de los hijos.',
    },
    {
      title: 'Talleres de desarrollo',
      text: 'Programas enfocados en habilidades sociales, manejo de estrés, autoestima y resolución de conflictos.',
    },
    {
      title: 'Colaboración con docentes',
      text: 'Diseño de estrategias pedagógicas inclusivas y apoyo en la adaptación de materiales y evaluaciones.',
    },
    {
      title: 'Remisión a especialistas',
      text: 'Orientación y remisión a profesionales de la salud mental o médicos especializados cuando la situación lo requiera.',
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
