import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface OrgNode {
  title: string;
  role?: string;
}

interface Pillar {
  num: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-nuestra-institucion',
  imports: [RouterLink],
  templateUrl: './nuestra-institucion.html',
  styleUrl: './nuestra-institucion.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuestraInstitucion implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '21 OCT', label: 'Aniversario institucional' },
    { value: '1993', label: 'Año de fundación' },
    { value: '3', label: 'Niveles articulados' },
    { value: '30+', label: 'Años formando' },
  ];

  readonly pillars: Pillar[] = [
    {
      num: '01',
      title: 'Educación de calidad',
      text: 'Profesores calificados y metodologías actualizadas que aseguran aprendizajes significativos en cada etapa escolar.',
    },
    {
      num: '02',
      title: 'Formación integral',
      text: 'Desarrollo humano, académico y espiritual que forma personas responsables, con mentalidad de ganadoras.',
    },
    {
      num: '03',
      title: 'Infraestructura moderna',
      text: 'Equipos, material didáctico y espacios de última generación al servicio del aprendizaje de docentes y estudiantes.',
    },
    {
      num: '04',
      title: 'Compromiso social',
      text: 'Formación de ciudadanos libres y comprometidos con el desarrollo de su sociedad y de su país.',
    },
  ];

  readonly directivos = [
    { title: 'Dirección de Orientación', children: ['Secretaría y recepción'] },
    {
      title: 'Dirección de Estudios',
      children: ['Coordinación Inicial', 'Coordinación Primaria', 'Coordinación Secundaria'],
    },
    {
      title: 'Administración',
      children: [
        'Secretaría y recepción',
        'Enfermería',
        'Contabilidad',
        'Biblioteca',
        'Tesorería',
        'Admisión',
        'Mantenimiento',
        'Comunicados',
        'Innovación tecnológica',
      ],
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
