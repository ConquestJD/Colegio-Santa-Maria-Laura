import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../../shared/aparecer';
import { Cabecera } from '../../../shared/cabecera/cabecera';
import { Cierre } from '../../../shared/cierre/cierre';
import { fotoGrande } from '../../../shared/foto';

@Component({
  selector: 'app-primaria',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './primaria.html',
  styleUrl: './primaria.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Primaria {
  readonly fotoCabecera = fotoGrande(
    '/assets/primaria/dia-de-la-primaria',
    1900,
    1011,
    'Estudiantes de Primaria con su profesora en el Día de la Educación Primaria',
    '50% 30%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/nuestra-institucion/aula',
    1475,
    1040,
    'Aula del colegio con carpetas azules y proyector',
  );

  readonly competencias = [
    {
      titulo: 'Comunicación',
      texto: 'Leer, escribir y expresarse bien, con exigencia y con el hábito de la lectura.',
    },
    {
      titulo: 'Matemática',
      texto: 'Razonar y resolver problemas, con ejemplos que se aplican a la vida real.',
    },
    {
      titulo: 'STEAM y Makerspace',
      texto: 'Proyectos que unen ciencia, tecnología, arte y creatividad para aprender haciendo.',
    },
    {
      titulo: 'Formación humana',
      texto: 'Valores, voluntad y afectos, presentes en todo lo que se aprende.',
    },
  ];

  readonly areas = [
    'Matemáticas',
    'Comunicación',
    'Personal Social',
    'Ciencia y Tecnología',
    'Tutoría',
    'Formación Religiosa',
    'Educación Física',
    'Arte y Cultura',
  ];

  readonly talleres = ['Taller de Inglés', 'TIC y Makerspace'];

  constructor() {
    aparecerAlBajar();
  }
}
