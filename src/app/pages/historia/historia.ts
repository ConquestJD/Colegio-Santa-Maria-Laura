import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto } from '../../shared/foto';

interface Hito {
  year: string;
  title: string;
  description: string;
  resolution: string;
  nivel: string;
}

interface Principio {
  title: string;
  description: string;
}

@Component({
  selector: 'app-historia',
  imports: [RouterLink, Cabecera, Cierre],
  templateUrl: './historia.html',
  styleUrl: './historia.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Historia {
  readonly fotoCabecera: Foto = {
    src: '/assets/historia/fachada.webp',
    srcset: '/assets/historia/fachada-960.webp 960w, /assets/historia/fachada.webp 1861w',
    alt: 'Fachada del colegio, de cuatro pisos, con el escudo y el nombre Colegio Santa María Laura',
    ancho: 1861,
    alto: 985,
    encuadre: '60% 62%',
  };

  readonly fotoCierre: Foto = {
    src: '/assets/historia/patio.webp',
    srcset: '/assets/historia/patio-960.webp 960w, /assets/historia/patio.webp 1470w',
    alt: 'Patio del colegio visto desde abajo, con los pasillos de los tres pisos iluminados',
    ancho: 1470,
    alto: 1130,
  };

  /** Inicio muestra los mismos años y resoluciones (inicio.spec.ts lo comprueba). */
  readonly timeline: Hito[] = [
    {
      year: '1993',
      title: 'Abrimos con el nivel Inicial',
      description:
        'El Ministerio de Educación lo reconoce oficialmente el mismo año de la fundación.',
      resolution: 'Nº 0219-1993-DREA',
      nivel: 'Inicial',
    },
    {
      year: '1999',
      title: 'Ampliamos a Primaria',
      description:
        'Seis años después, los alumnos ya pueden continuar en el colegio al terminar Inicial.',
      resolution: 'Nº 0685-1999-DREA',
      nivel: 'Primaria',
    },
    {
      year: '2007',
      title: 'Completamos con Secundaria',
      description:
        'La etapa escolar queda completa, con la preparación para la vida universitaria como meta.',
      resolution: 'Nº 0180-2007-DREA',
      nivel: 'Secundaria',
    },
  ];

  readonly principios: Principio[] = [
    {
      title: 'Educación personalizada',
      description:
        'Acompañamos a cada estudiante según sus necesidades, sus talentos y sus posibilidades.',
    },
    {
      title: 'Valores humanos y cristianos',
      description:
        'Educamos en las virtudes que ella vivió, como la entrega y el amor a los demás.',
    },
    {
      title: 'Un proyecto curricular propio',
      description:
        'Responde a las exigencias del mundo moderno y a lo que nuestros estudiantes necesitan aprender.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
