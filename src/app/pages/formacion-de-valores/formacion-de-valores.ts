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

interface Valor {
  num: string;
  title: string;
  text: string;
  img: string;
}

@Component({
  selector: 'app-formacion-de-valores',
  imports: [RouterLink, CommonModule],
  templateUrl: './formacion-de-valores.html',
  styleUrl: './formacion-de-valores.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormacionDeValores implements AfterViewInit, OnDestroy {
  readonly facts = [
    { value: '8', label: 'Valores institucionales' },
    { value: '360°', label: 'Formación integral' },
    { value: '1', label: 'Perfil del estudiante' },
  ];

  readonly valores: Valor[] = [
    {
      num: '01',
      title: 'Brinda formación en valores',
      text: 'Procura el desarrollo de virtudes humanas como medio de perfeccionamiento personal y de servicio a la sociedad, con énfasis en el amor a la verdad, la libertad y el respeto por la dignidad de toda persona.',
      img: '/assets/nuestras-metas/Brinda_formacion_en_valores.webp',
    },
    {
      num: '02',
      title: 'Forma para la vida',
      text: 'La educación incluye en su currículo aspectos como familia, trabajo, medio ambiente, sociedad, afectividad y preparación para el cambio, para ubicarse y comprender el mundo en que vivimos.',
      img: '/assets/nuestras-metas/Forma_para_la_vida.webp',
    },
    {
      num: '03',
      title: 'Identidad nacional y carácter internacional',
      text: 'Promueve valores lingüísticos y culturales propios y, a la vez, prepara al estudiante para abrirse a otras culturas a través del dominio de una segunda lengua.',
      img: '/assets/nuestras-metas/Promuebe_indentidad_nacional.webp',
    },
    {
      num: '04',
      title: 'Desarrolla la creatividad',
      text: 'Las actividades culturales y artísticas son parte del plan curricular integral, favoreciendo el aprendizaje autónomo a través del descubrimiento y la investigación.',
      img: '/assets/nuestras-metas/Desarrolla_la_creatividad.webp',
    },
    {
      num: '05',
      title: 'Educación doctrinal y formación espiritual',
      text: 'Con respeto a la libertad de conciencia, organiza actividades de formación doctrinal religiosa y atención espiritual para estudiantes, maestros, personal y padres de familia.',
      img: '/assets/nuestras-metas/educacion_doctrinal_religiosa.webp',
    },
    {
      num: '06',
      title: 'Forma líderes con valores',
      text: 'Educa en valores humanos que capacitan al estudiante para convertirse en el líder que la sociedad actual necesita, con énfasis en la formación de la conciencia social.',
      img: '/assets/nuestras-metas/lideres_con_valores.webp',
    },
    {
      num: '07',
      title: 'Innovación educativa',
      text: 'La actualización permanente del profesorado confiere al colegio un carácter innovador en tecnología educativa y creatividad pedagógica.',
      img: '/assets/nuestras-metas/innovacion_educativa.webp',
    },
    {
      num: '08',
      title: 'Unión entre la familia y el colegio',
      text: 'Familia y colegio deben ser dos ámbitos equilibrados y coherentes en valores, sentando las bases más firmes para una educación de calidad.',
      img: '/assets/nuestras-metas/Familia_y_colegio.webp',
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
