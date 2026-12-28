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

interface Atributo {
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
  selector: 'app-comedor',
  imports: [RouterLink, CommonModule],
  templateUrl: './comedor.html',
  styleUrl: './comedor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Comedor implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '100%', label: 'Menús balanceados' },
    { value: '6', label: 'Pilares de servicio' },
    { value: 'HACCP', label: 'Estándares de higiene' },
  ];

  readonly atributos: Atributo[] = [
    {
      num: '01',
      title: 'Menú balanceado',
      text: 'Combinación adecuada de proteínas, carbohidratos, vitaminas y minerales para una nutrición completa y equilibrada.',
    },
    {
      num: '02',
      title: 'Calidad y seguridad',
      text: 'Procesos controlados, insumos frescos y supervisión constante para garantizar alimentos seguros y de alta calidad.',
    },
    {
      num: '03',
      title: 'Ambiente saludable',
      text: 'Espacios cómodos y supervisados que fomentan hábitos alimentarios positivos y una convivencia agradable.',
    },
    {
      num: '04',
      title: 'Educación nutricional',
      text: 'Programas educativos para estudiantes y familias sobre hábitos alimentarios saludables y nutrición adecuada.',
    },
    {
      num: '05',
      title: 'Supervisión profesional',
      text: 'Personal capacitado y nutricionistas que supervisan el servicio y garantizan estándares de excelencia.',
    },
    {
      num: '06',
      title: 'Bienestar integral',
      text: 'Compromiso con el bienestar físico, cognitivo y emocional de nuestros estudiantes a través de una alimentación adecuada.',
    },
  ];

  readonly galleries: GalleryItem[] = [
    {
      img: '/assets/nuestras-metas/nuestras-metas-3.webp',
      title: 'Salón principal',
      caption: 'Un ambiente luminoso y sereno para compartir',
    },
    {
      img: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      title: 'Servicio de alimentos',
      caption: 'Menús diarios bajo supervisión profesional',
    },
    {
      img: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      title: 'Nutrición escolar',
      caption: 'Alimentación equilibrada por etapa de crecimiento',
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
