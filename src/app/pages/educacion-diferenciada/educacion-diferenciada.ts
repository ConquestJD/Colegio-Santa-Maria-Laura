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

@Component({
  selector: 'app-educacion-diferenciada',
  imports: [RouterLink, CommonModule],
  templateUrl: './educacion-diferenciada.html',
  styleUrl: './educacion-diferenciada.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducacionDiferenciada implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '1:1', label: 'Preceptora por familia' },
    { value: '100%', label: 'Atención personalizada' },
    { value: '3', label: 'Niveles diferenciados' },
  ];

  readonly pillars: Pillar[] = [
    {
      num: '01',
      title: 'Atención personalizada',
      text: 'Cada familia tiene asignada una preceptora que armoniza la acción educativa de todos los profesores y asesora directamente a los padres.',
    },
    {
      num: '02',
      title: 'Alto nivel académico',
      text: 'El trabajo y estudio personal del estudiante constituyen los ejes centrales del proceso de aprendizaje, fomentando exigencia y calidad.',
    },
    {
      num: '03',
      title: 'Desarrollo integral',
      text: 'Capacidades motoras, psicomotoras, afectivas y cognitivas atendidas conforme al nivel y perfil de cada estudiante.',
    },
    {
      num: '04',
      title: 'Excelencia como estilo',
      text: 'La excelencia en el ser y el actuar como consecuencia del desarrollo armónico de todas las dimensiones del ser humano.',
    },
    {
      num: '05',
      title: 'Aprender a aprender',
      text: 'Desarrollo de aprendizajes metacognitivos: aprender a pensar, aprender a aprender y gestionar la propia formación.',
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
