import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-biblioteca',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './biblioteca.html',
  styleUrl: './biblioteca.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Biblioteca {
  readonly fotoCierre = fotoGrande(
    '/assets/nuestra-institucion/entrada',
    1690,
    880,
    'Entrada principal del colegio, con plantas a los lados',
  );

  readonly coleccion = [
    {
      titulo: 'Literatura infantil',
      texto: 'Para escuchar historias, mirar y empezar a leer.',
    },
    {
      titulo: 'Literatura juvenil',
      texto: 'Para disfrutar de la lectura y formar un criterio propio.',
    },
    {
      titulo: 'Consulta académica',
      texto: 'Libros y materiales para las tareas y los trabajos de investigación de cada nivel.',
    },
  ];

  readonly servicios = [
    {
      titulo: 'Préstamo de materiales',
      texto: 'Un sistema ordenado, con seguimiento y renovación de los libros prestados.',
    },
    {
      titulo: 'Recursos digitales',
      texto: 'Bibliotecas virtuales, plataformas educativas y herramientas para investigar.',
    },
    {
      titulo: 'Orientación',
      texto: 'Ayuda para elegir materiales, buscar información y desarrollar un proyecto.',
    },
    {
      titulo: 'Espacios de estudio',
      texto: 'Zonas de silencio para leer a solas y mesas para trabajar en equipo.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
