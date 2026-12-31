import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto, fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-formacion-de-valores',
  imports: [Cabecera, Cierre],
  templateUrl: './formacion-de-valores.html',
  styleUrl: './formacion-de-valores.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormacionDeValores {
  readonly fotoCabecera = fotoGrande(
    '/assets/formacion-de-valores/campana-solidaria',
    1900,
    1011,
    'Estudiantes reunidos con los regalos de la campaña navideña solidaria en el Hogar Virgen del Rosario',
    '50% 45%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/fotos/primaria-valores',
    1900,
    1267,
    'Un alumno, con el pulgar en alto, delante de un mural de valores: amor, amistad, honestidad',
    '50% 35%',
  );

  readonly bloques: { foto: Foto; principios: { titulo: string; texto: string }[] }[] = [
    {
      foto: {
        src: '/assets/formacion-de-valores/entrega.webp',
        alt: 'Una estudiante entrega un regalo durante la campaña navideña solidaria',
        ancho: 1200,
        alto: 1140,
      },
      principios: [
        {
          titulo: 'Virtudes para servir',
          texto:
            'Cultivamos las virtudes humanas para crecer como personas y servir a la sociedad, con amor a la verdad, a la libertad y a la dignidad de todos.',
        },
        {
          titulo: 'Líderes con valores',
          texto:
            'Educamos en los valores que permiten guiar a otros, con especial atención a la conciencia social.',
        },
      ],
    },
    {
      foto: {
        src: '/assets/historia/desfile-29-aniversario.webp',
        alt: 'Escolta del colegio con la bandera del Perú en un desfile por la Plaza de Armas de Abancay',
        ancho: 1195,
        alto: 765,
      },
      principios: [
        {
          titulo: 'Identidad peruana, mirada abierta',
          texto:
            'Promovemos nuestra lengua y nuestra cultura. Al mismo tiempo, el dominio de una segunda lengua abre la puerta a otras culturas.',
        },
        {
          titulo: 'Formación para la vida',
          texto:
            'El plan de estudios incluye la familia, el trabajo, el medio ambiente, la sociedad y los afectos, para comprender el mundo y prepararse para el cambio.',
        },
      ],
    },
    {
      foto: {
        src: '/assets/formacion-de-valores/teclado.webp',
        alt: 'Una estudiante toca el teclado en una celebración del colegio',
        ancho: 1100,
        alto: 860,
        encuadre: '50% 70%',
      },
      principios: [
        {
          titulo: 'Creatividad',
          texto:
            'Las actividades culturales y artísticas forman parte del plan de estudios. Ayudan a descubrir, investigar y aprender con autonomía.',
        },
        {
          titulo: 'Innovación educativa',
          texto:
            'Los profesores se actualizan de manera permanente en tecnología y en nuevas formas de enseñar.',
        },
      ],
    },
    {
      foto: {
        src: '/assets/fotos/adviento-grupo.webp',
        alt: 'Alumnos de Primaria y su profesora alrededor de la corona de Adviento, delante de un nacimiento',
        ancho: 1500,
        alto: 1000,
      },
      principios: [
        {
          titulo: 'Fe y vida espiritual',
          texto:
            'Con respeto a la libertad de conciencia, ofrecemos formación religiosa y atención espiritual a estudiantes, maestros, personal y padres de familia.',
        },
        {
          titulo: 'Familia y colegio unidos',
          texto:
            'Cuando los dos comparten los mismos valores, la educación se apoya en bases más firmes.',
        },
      ],
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
