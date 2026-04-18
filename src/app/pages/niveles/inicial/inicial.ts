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

interface PlanRow {
  area: string;
  t1: boolean;
  t2: boolean;
}

interface Experiencia {
  num: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-inicial',
  imports: [RouterLink, CommonModule],
  templateUrl: './inicial.html',
  styleUrl: './inicial.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inicial implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '3–5', label: 'Años de edad' },
    { value: '20+', label: 'Años de experiencia' },
    { value: '360°', label: 'Formación integral' },
  ];

  readonly plan: PlanRow[] = [
    { area: 'Matemáticas', t1: false, t2: true },
    { area: 'Comunicación', t1: false, t2: true },
    { area: 'Personal Social', t1: false, t2: true },
    { area: 'Ciencia y Tecnología', t1: false, t2: true },
    { area: 'Psicomotricidad', t1: false, t2: true },
    { area: 'Formación Religiosa', t1: false, t2: true },
    { area: 'Arte', t1: false, t2: true },
    { area: 'Taller de Inglés', t1: false, t2: true },
    { area: 'TIC', t1: false, t2: true },
  ];

  readonly experiencias: Experiencia[] = [
    {
      num: '01',
      title: 'Lenguaje y comunicación',
      text: 'Desarrollo del habla, escucha activa y primeros acercamientos a la lectura con enfoque lúdico y personalizado.',
    },
    {
      num: '02',
      title: 'Pensamiento lógico',
      text: 'Clasificación, seriación, conteo y resolución de problemas a través de materiales concretos y manipulativos.',
    },
    {
      num: '03',
      title: 'Educación emocional',
      text: 'Reconocimiento de emociones, empatía, autonomía progresiva y hábitos de convivencia en comunidad.',
    },
    {
      num: '04',
      title: 'Desarrollo espiritual',
      text: 'Formación en valores y primeros encuentros con la fe, acompañados con sensibilidad y respeto.',
    },
  ];

  readonly galleries = [
    { src: '/assets/inicial/inicial-1.webp', caption: 'Aulas acogedoras' },
    { src: '/assets/inicial/inicial-2.webp', caption: 'Psicomotricidad' },
    { src: '/assets/inicial/inicial-3.webp', caption: 'Arte y creatividad' },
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
