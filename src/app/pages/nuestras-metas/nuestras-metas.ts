import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADMISION } from '../../shared/site-config';

interface Valor {
  num: string;
  title: string;
  text: string;
  image: string;
}

interface Fact {
  value: string;
  label: string;
}

@Component({
  selector: 'app-nuestras-metas',
  imports: [RouterLink],
  templateUrl: './nuestras-metas.html',
  styleUrl: './nuestras-metas.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuestrasMetas implements AfterViewInit, OnDestroy {
  readonly admisionAnio = ADMISION.anio;

  readonly facts: Fact[] = [
    { value: '1993', label: 'Año de fundación' },
    { value: '30+', label: 'Años formando' },
    { value: '3', label: 'Niveles educativos' },
    { value: '100%', label: 'Educación personalizada' },
  ];

  readonly valores: Valor[] = [
    {
      num: '01',
      title: 'Responsabilidad',
      text: 'Promovemos en nuestros estudiantes el cumplimiento consciente de sus deberes académicos y personales. La responsabilidad implica asumir las consecuencias de las propias acciones y actuar con constancia en la búsqueda de la excelencia.',
      image: '/assets/nuestras-metas/Brinda_formacion_en_valores.webp',
    },
    {
      num: '02',
      title: 'Puntualidad e igualdad',
      text: 'Valoramos el respeto por el tiempo propio y ajeno como acto de consideración. Tratamos a todos los miembros de nuestra comunidad con equidad, reconociendo la dignidad de cada persona sin distinción.',
      image: '/assets/nuestras-metas/Forma_para_la_vida.webp',
    },
    {
      num: '03',
      title: 'Respeto',
      text: 'Fomentamos el respeto mutuo entre estudiantes, docentes y familias. Se manifiesta en la escucha atenta, el trato cordial, el cuidado de los espacios compartidos y la valoración de las ideas ajenas.',
      image: '/assets/nuestras-metas/Promuebe_indentidad_nacional.webp',
    },
    {
      num: '04',
      title: 'Liderazgo',
      text: 'Formamos jóvenes capaces de inspirar, guiar y servir con integridad. Nuestro liderazgo se basa en el ejemplo, la escucha, el trabajo en equipo y la toma de decisiones que beneficien al conjunto.',
      image: '/assets/nuestras-metas/lideres_con_valores.webp',
    },
    {
      num: '05',
      title: 'Honestidad',
      text: 'Cultivamos la honestidad como base de la confianza. Implica decir la verdad, actuar con transparencia, reconocer los propios errores y mantener coherencia entre lo que se piensa, se dice y se hace.',
      image: '/assets/nuestras-metas/Familia_y_colegio.webp',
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
