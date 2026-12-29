import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto } from '../../shared/foto';

interface Pilar {
  titulo: string;
  texto: string;
  foto: Foto;
}

interface Area {
  titulo: string;
  partes: string[];
}

const FOTOS = '/assets/nuestra-institucion';

@Component({
  selector: 'app-nuestra-institucion',
  imports: [RouterLink, Cabecera, Cierre],
  templateUrl: './nuestra-institucion.html',
  styleUrl: './nuestra-institucion.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuestraInstitucion {
  readonly fotoCabecera: Foto = {
    src: `${FOTOS}/entrada.webp`,
    srcset: `${FOTOS}/entrada-960.webp 960w, ${FOTOS}/entrada.webp 1690w`,
    alt: 'Vestíbulo de entrada del colegio, con plantas y la puerta principal junto a la Dirección',
    ancho: 1690,
    alto: 880,
    encuadre: '50% 55%',
  };

  readonly fotoCierre: Foto = {
    src: `${FOTOS}/aula.webp`,
    srcset: `${FOTOS}/aula-960.webp 960w, ${FOTOS}/aula.webp 1475w`,
    alt: 'Aula de clases con carpetas azules, proyector y pantalla',
    ancho: 1475,
    alto: 1040,
  };

  readonly pilares: Pilar[] = [
    {
      titulo: 'Educación de calidad',
      texto:
        'Profesores calificados y métodos actualizados que logran aprendizajes significativos en cada etapa.',
      foto: {
        src: `${FOTOS}/pilar-calidad.webp`,
        alt: 'Dos estudiantes de Secundaria revisan su trabajo de Ciencia y Tecnología',
        ancho: 640,
        alto: 800,
      },
    },
    {
      titulo: 'Formación integral',
      texto: 'Desarrollo humano, académico y espiritual, para formar personas responsables.',
      foto: {
        src: `${FOTOS}/pilar-integral.webp`,
        alt: 'Estudiante toca el teclado en el Día de la Educación Primaria',
        ancho: 640,
        alto: 800,
      },
    },
    {
      titulo: 'Infraestructura moderna',
      texto: 'Equipos, material didáctico y espacios al servicio de docentes y estudiantes.',
      foto: {
        src: `${FOTOS}/pilar-infraestructura.webp`,
        alt: 'Casilleros en un pasillo del colegio, con plantas al fondo',
        ancho: 628,
        alto: 785,
      },
    },
    {
      titulo: 'Compromiso social',
      texto: 'Ciudadanos libres y solidarios, que aportan al desarrollo de su comunidad y del país.',
      foto: {
        src: `${FOTOS}/pilar-social.webp`,
        alt: 'Una estudiante entrega regalos en la Campaña Navideña Solidaria',
        ancho: 640,
        alto: 800,
      },
    },
  ];

  /** De mayor a menor. Del último cargo dependen todas las áreas. */
  readonly direccion = ['Promotora LSC', 'Consejo de Dirección', 'Dirección General'];

  readonly areas: Area[] = [
    { titulo: 'Dirección de Orientación', partes: ['Secretaría y recepción'] },
    {
      titulo: 'Dirección de Estudios',
      partes: ['Coordinación Inicial', 'Coordinación Primaria', 'Coordinación Secundaria'],
    },
    {
      titulo: 'Administración',
      partes: [
        'Secretaría y recepción',
        'Enfermería',
        'Contabilidad',
        'Biblioteca',
        'Tesorería',
        'Admisión',
        'Mantenimiento',
        'Comunicados',
        'Innovación tecnológica',
      ],
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
