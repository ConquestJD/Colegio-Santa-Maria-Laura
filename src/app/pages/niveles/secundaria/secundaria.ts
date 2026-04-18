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

interface PlanItem {
  cat: string;
  areas: string[];
}

interface Pillar {
  num: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-secundaria',
  imports: [RouterLink, CommonModule],
  templateUrl: './secundaria.html',
  styleUrl: './secundaria.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Secundaria implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '12–17', label: 'Años de edad' },
    { value: '30+', label: 'Años de experiencia' },
    { value: '100%', label: 'Preparación universitaria' },
  ];

  readonly pillars: Pillar[] = [
    {
      num: '01',
      title: 'Formación científica y humanista',
      text: 'Un programa que articula ciencia, letras y humanidades, consolidando una visión crítica y rigurosa del conocimiento.',
    },
    {
      num: '02',
      title: 'Enseñanza personalizada',
      text: 'Atención a los intereses, características y necesidades de cada estudiante como eje del modelo pedagógico.',
    },
    {
      num: '03',
      title: 'Hábitos y estrategias de estudio',
      text: 'Trabajo autónomo, técnicas de investigación y pensamiento crítico que sustentan el aprendizaje permanente.',
    },
    {
      num: '04',
      title: 'Liderazgo y ciudadanía',
      text: 'Formación en valores, convivencia democrática y compromiso con el entorno social y cultural.',
    },
  ];

  readonly plan: PlanItem[] = [
    {
      cat: 'Áreas curriculares',
      areas: [
        'Comunicación',
        'Lenguaje',
        'Comprensión Lingüística',
        'Literatura',
        'Razonamiento Verbal',
        'Matemática: Aritmética, Álgebra, Geometría, Trigonometría, RM',
        'Ciencias Sociales: Historia del Perú y Universal, Geografía, Economía',
        'Desarrollo Personal y Ciudadanía',
        'Educación Religiosa',
        'Arte y Cultura',
        'Educación Física',
        'Educación para el Trabajo',
        'Inglés',
        'Ciencia y Tecnología: Biología, Física, Química',
        'Tutoría y Orientación Educativa',
      ],
    },
    {
      cat: 'Talleres',
      areas: ['Oratoria', 'Ajedrez', 'Etiqueta Social', 'Básquet', 'Vóley', 'Canto'],
    },
  ];

  readonly galleries = [
    { src: '/assets/secundaria/secundaria-1.webp', caption: 'Laboratorios y tecnología' },
    { src: '/assets/secundaria/secundaria-2.webp', caption: 'Espacios académicos' },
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
