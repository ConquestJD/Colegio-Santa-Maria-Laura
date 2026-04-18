import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ElementoLogo {
  num: string;
  title: string;
  description: string;
  color: string;
  colorLabel: string;
  borderLight?: boolean;
}

@Component({
  selector: 'app-elementos-institucionales',
  imports: [CommonModule, RouterLink],
  templateUrl: './elementos-institucionales.html',
  styleUrl: './elementos-institucionales.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementosInstitucionales implements AfterViewInit, OnDestroy {
  readonly elementos: ElementoLogo[] = [
    {
      num: '01',
      title: 'La Estrella',
      description:
        'Representa la renovación y el nacimiento de una propuesta educativa basada en estándares mundiales.',
      color: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
      colorLabel: 'Blanco',
      borderLight: true,
    },
    {
      num: '02',
      title: 'La Cruz',
      description: 'Es señal de nuestro compromiso con los valores cristianos que promovemos.',
      color: 'linear-gradient(135deg, #1E3A8A 0%, #1E40AF 100%)',
      colorLabel: 'Azul',
    },
    {
      num: '03',
      title: 'El Azul',
      description: 'Representa la confianza que brindamos a nuestra comunidad educativa.',
      color: 'linear-gradient(135deg, #1E3A8A 0%, #1E40AF 100%)',
      colorLabel: 'Azul',
    },
    {
      num: '04',
      title: 'El Gris',
      description: 'Representa nuestra trayectoria, madurez y conocimiento del sector educativo.',
      color: 'linear-gradient(135deg, #64748B 0%, #94A3B8 100%)',
      colorLabel: 'Gris',
    },
    {
      num: '05',
      title: 'El Rojo',
      description:
        'Refleja el entusiasmo de nuestra propuesta educativa y la juventud y fuerza de nuestros estudiantes.',
      color: 'linear-gradient(135deg, #C41E3A 0%, #DC2626 100%)',
      colorLabel: 'Rojo',
    },
    {
      num: '06',
      title: 'El Blanco',
      description:
        'Representa la modernidad que buscamos forjar mediante la implementación de la tecnología.',
      color: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
      colorLabel: 'Blanco',
      borderLight: true,
    },
    {
      num: '07',
      title: 'Las Letras SML',
      description:
        'Inspiradas en la patrona del colegio, Santa María Laura de Jesús Montoya Gottfriedt Upegui.',
      color: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
      colorLabel: 'Blanco',
      borderLight: true,
    },
  ];

  readonly facts = [
    { value: '7', label: 'Elementos simbólicos' },
    { value: '3', label: 'Colores institucionales' },
    { value: '1', label: 'Identidad Laureana' },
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
