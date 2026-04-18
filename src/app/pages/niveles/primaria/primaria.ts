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

interface Area {
  num: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-primaria',
  imports: [RouterLink, CommonModule],
  templateUrl: './primaria.html',
  styleUrl: './primaria.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Primaria implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '6–11', label: 'Años de edad' },
    { value: '6', label: 'Grados académicos' },
    { value: 'STEAM', label: 'Enfoque integrado' },
  ];

  readonly plan: PlanItem[] = [
    {
      cat: 'Áreas curriculares',
      areas: [
        'Matemáticas',
        'Comunicación',
        'Personal Social',
        'Ciencia y Tecnología',
        'Tutoría',
        'Formación Religiosa',
        'Educación Física',
        'Arte y Cultura',
      ],
    },
    {
      cat: 'Talleres',
      areas: ['Taller de Inglés', 'TIC y Makerspace'],
    },
  ];

  readonly areas: Area[] = [
    {
      num: '01',
      title: 'Comunicación',
      text: 'Lectura, escritura y expresión oral con criterios de alta exigencia y sólidos hábitos lectores.',
    },
    {
      num: '02',
      title: 'Matemática',
      text: 'Razonamiento, resolución de problemas y pensamiento lógico con enfoque aplicado a la vida real.',
    },
    {
      num: '03',
      title: 'STEAM y Makerspace',
      text: 'Proyectos que integran ciencia, tecnología, arte y creatividad para aprender haciendo.',
    },
    {
      num: '04',
      title: 'Formación humana',
      text: 'Educación en valores, voluntad y afectividad como eje transversal de cada experiencia académica.',
    },
  ];

  readonly galleries = [
    { src: '/assets/primaria/primaria-1.webp', caption: 'Biblioteca y lectura' },
    { src: '/assets/primaria/primaria2.webp', caption: 'Aprendizaje digital' },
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
