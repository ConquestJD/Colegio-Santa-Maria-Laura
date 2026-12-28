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

interface Recurso {
  num: string;
  title: string;
  text: string;
}

interface GalleryItem {
  img: string;
  title: string;
  caption: string;
}

@Component({
  selector: 'app-biblioteca',
  imports: [RouterLink, CommonModule],
  templateUrl: './biblioteca.html',
  styleUrl: './biblioteca.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Biblioteca implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '+ 3,000', label: 'Títulos en colección' },
    { value: '6', label: 'Ambientes de estudio' },
    { value: '24/7', label: 'Acceso digital' },
  ];

  readonly recursos: Recurso[] = [
    {
      num: '01',
      title: 'Fondo bibliográfico',
      text: 'Libros, colecciones y material de consulta para todas las etapas educativas, desde inicial hasta secundaria.',
    },
    {
      num: '02',
      title: 'Recursos digitales',
      text: 'Plataformas educativas, bibliotecas virtuales y herramientas de investigación para complementar el aprendizaje.',
    },
    {
      num: '03',
      title: 'Programas lectores',
      text: 'Actividades que fomentan la lectura, el análisis crítico y el gusto por aprender de manera dinámica y participativa.',
    },
    {
      num: '04',
      title: 'Espacios de estudio',
      text: 'Ambientes diseñados para trabajo individual y colaborativo, con áreas silenciosas y espacios de trabajo en equipo.',
    },
    {
      num: '05',
      title: 'Orientación personalizada',
      text: 'Asesoría en la selección de materiales, apoyo en proyectos de investigación y guía en el uso de recursos.',
    },
    {
      num: '06',
      title: 'Préstamo de materiales',
      text: 'Sistema organizado con seguimiento y renovación de materiales bibliográficos y recursos educativos.',
    },
  ];

  readonly galleries: GalleryItem[] = [
    {
      img: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      title: 'Zona de lectura',
      caption: 'Ambientes luminosos para lectura individual',
    },
    {
      img: '/assets/nuestras-metas/nuestras-metas-3.webp',
      title: 'Investigación',
      caption: 'Mesas de investigación y consulta',
    },
    {
      img: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      title: 'Trabajo colaborativo',
      caption: 'Áreas para proyectos en equipo',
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
