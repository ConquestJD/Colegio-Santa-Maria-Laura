import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto } from '../../shared/foto';

interface Idea {
  titulo: string;
  texto: string;
}

const FOTOS = '/assets/nuestras-metas';

@Component({
  selector: 'app-nuestras-metas',
  imports: [Cabecera, Cierre],
  templateUrl: './nuestras-metas.html',
  styleUrl: './nuestras-metas.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuestrasMetas {
  readonly fotoCabecera: Foto = {
    src: `${FOTOS}/dia-del-logro.webp`,
    srcset: `${FOTOS}/dia-del-logro-960.webp 960w, ${FOTOS}/dia-del-logro.webp 1900w`,
    alt: 'Estudiantes presentan un herbario a sus compañeros en el Día del Logro',
    ancho: 1900,
    alto: 835,
  };

  readonly fotoCierre: Foto = {
    src: `${FOTOS}/sala-computo.webp`,
    srcset: `${FOTOS}/sala-computo-960.webp 960w, ${FOTOS}/sala-computo.webp 1596w`,
    alt: 'Sala de cómputo del colegio, amplia y con luz natural',
    ancho: 1596,
    alto: 790,
  };

  readonly valores: Idea[] = [
    {
      titulo: 'Responsabilidad',
      texto:
        'Cada estudiante cumple a conciencia sus deberes académicos y personales, asume las consecuencias de sus actos y busca la excelencia con constancia.',
    },
    {
      titulo: 'Puntualidad e igualdad',
      texto:
        'Respetamos el tiempo propio y el ajeno, y tratamos a todos con equidad, reconociendo la dignidad de cada persona sin distinción.',
    },
    {
      titulo: 'Respeto',
      texto:
        'Estudiantes, docentes y familias se escuchan con atención, se tratan con cordialidad, cuidan los espacios comunes y valoran las ideas de los demás.',
    },
    {
      titulo: 'Liderazgo',
      texto:
        'Formamos jóvenes que inspiran, guían y sirven con integridad, a través del ejemplo, la escucha, el trabajo en equipo y las decisiones que benefician a todos.',
    },
    {
      titulo: 'Honestidad',
      texto:
        'Es la base de la confianza: decir la verdad, actuar con transparencia, reconocer los errores y ser coherentes con lo que se piensa, se dice y se hace.',
    },
  ];

  readonly principios: Idea[] = [
    {
      titulo: 'Educación centrada en el estudiante',
      texto: 'Respondemos a lo que necesita en cada etapa: Inicial, Primaria y Secundaria.',
    },
    {
      titulo: 'Formación integral de calidad',
      texto: 'Buscamos aprendizajes significativos, al día con las demandas del mundo actual.',
    },
    {
      titulo: 'Educación en valores',
      texto: 'Los valores acompañan todo lo que se aprende, fieles a nuestro estilo educativo.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
