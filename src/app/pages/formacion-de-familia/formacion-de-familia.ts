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

interface PerfilRow {
  letter: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-formacion-de-familia',
  imports: [RouterLink, CommonModule],
  templateUrl: './formacion-de-familia.html',
  styleUrl: './formacion-de-familia.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormacionDeFamilia implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '7', label: 'Rasgos del perfil familiar' },
    { value: '1º', label: 'Educadores del hogar' },
    { value: '360°', label: 'Alianza educativa' },
  ];

  readonly perfiles: PerfilRow[] = [
    {
      letter: 'a',
      title: 'Compromiso como primeros educadores',
      text: 'Asumen con responsabilidad y coherencia su rol de primeros educadores, dispuestos a formarse permanentemente para ejercer esta tarea.',
    },
    {
      letter: 'b',
      title: 'Valores cristianos en libertad',
      text: 'Cultivan los valores cristianos, incentivando en sus hijos una vida consecuente con los principios de la fe, en un ambiente de libertad y respeto.',
    },
    {
      letter: 'c',
      title: 'Promotores de valores en la familia',
      text: 'Crean un ambiente formativo en el hogar a través de la ejemplaridad y el cultivo de buenas relaciones familiares.',
    },
    {
      letter: 'd',
      title: 'Identificación con el modelo educativo',
      text: 'Están identificados con el modelo educativo, principios y normas del colegio, y actúan en coherencia con ellos.',
    },
    {
      letter: 'e',
      title: 'Colaboradores y participativos',
      text: 'Son solidarios y participativos en la comunidad escolar, apoyando las iniciativas de mejora del colegio.',
    },
    {
      letter: 'f',
      title: 'Respeto a los compromisos',
      text: 'Son respetuosos con sus compromisos institucionales, mostrándose puntuales y cumplidos con los mismos.',
    },
    {
      letter: 'g',
      title: 'Apertura y solidaridad',
      text: 'Son abiertos, respetuosos y solidarios con las otras familias, integrándose en la acción educadora del colegio.',
    },
  ];

  readonly galleries = [
    { src: '/assets/nuestras-metas/nuestras-metas-2.jpg', caption: 'Formación para padres' },
    { src: '/assets/nuestras-metas/nuestras-metas-3.webp', caption: 'Eventos familiares' },
    { src: '/assets/nuestras-metas/nuestras-metas-1.jpg', caption: 'Espacios de diálogo' },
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
