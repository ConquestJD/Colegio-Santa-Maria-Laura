import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-psicopedagogica',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './psicopedagogica.html',
  styleUrl: './psicopedagogica.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Psicopedagogica {
  readonly fotoCabecera = fotoGrande(
    '/assets/psicopedagogica/vive-feliz',
    1900,
    1095,
    'Cinco estudiantes sonríen dentro de un marco de flores con la frase Vive feliz',
    '50% 40%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/psicopedagogica/companeros',
    1500,
    1077,
    'Dos compañeros de clase abrazados en el Día Mundial de la Salud Mental',
    '50% 45%',
  );

  readonly grupos = [
    {
      titulo: 'Estudiantes',
      servicios: [
        {
          titulo: 'Evaluación psicopedagógica',
          texto: 'Conocemos sus necesidades educativas y preparamos un plan de trabajo.',
        },
        {
          titulo: 'Apoyo en el aprendizaje',
          texto:
            'Adaptamos estrategias y materiales para quienes tienen dificultades o necesidades educativas especiales.',
        },
        {
          titulo: 'Talleres',
          texto: 'Habilidades sociales, manejo del estrés, autoestima y solución de conflictos.',
        },
      ],
    },
    {
      titulo: 'Padres de familia',
      servicios: [
        {
          titulo: 'Orientación individual o en grupo',
          texto:
            'Conversamos sobre el desarrollo y el rendimiento de sus hijos, con pautas para los retos académicos y emocionales.',
        },
      ],
    },
    {
      titulo: 'Profesores',
      servicios: [
        {
          titulo: 'Asesoría en el aula',
          texto: 'Los ayudamos a reconocer las dificultades de aprendizaje y a enseñar a cada estudiante según lo que necesita.',
        },
        {
          titulo: 'Materiales inclusivos',
          texto: 'Adaptamos con ellos las actividades y las evaluaciones para que todos tengan las mismas oportunidades.',
        },
      ],
    },
  ];

  readonly pasos = [
    {
      titulo: 'Escuchamos y evaluamos',
      texto: 'Conversamos con el estudiante y su familia, y recogemos lo que observan sus profesores.',
    },
    {
      titulo: 'Acordamos un plan',
      texto: 'Definimos qué apoyo necesita y cómo puede ayudar cada persona, en casa y en el colegio.',
    },
    {
      titulo: 'Revisamos los avances',
      texto: 'Volvemos a evaluar cada cierto tiempo y ajustamos el plan cuando hace falta.',
    },
    {
      titulo: 'Recomendamos un especialista',
      texto: 'Si la situación lo requiere, orientamos a la familia para acudir a un profesional externo.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
