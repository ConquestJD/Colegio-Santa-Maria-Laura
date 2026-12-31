import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../../shared/aparecer';
import { Cabecera } from '../../../shared/cabecera/cabecera';
import { Cierre } from '../../../shared/cierre/cierre';
import { fotoGrande } from '../../../shared/foto';

@Component({
  selector: 'app-secundaria',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './secundaria.html',
  styleUrl: './secundaria.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Secundaria {
  readonly fotoCabecera = fotoGrande(
    '/assets/fotos/secundaria-aula',
    1900,
    1203,
    'Una alumna de Secundaria escribe en su cuaderno mientras el profesor revisa el trabajo de otro estudiante',
    '50% 30%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/fotos/secundaria-libros',
    1900,
    1216,
    'Una alumna y un alumno de Secundaria con los cuadernos del colegio en las manos',
    '50% 35%',
  );

  readonly ejes = [
    {
      titulo: 'Formación científica y humanista',
      texto: 'Ciencias, letras y humanidades se estudian juntas, con una mirada crítica y rigurosa.',
    },
    {
      titulo: 'Enseñanza personalizada',
      texto: 'Partimos de los intereses, las características y las necesidades de cada estudiante.',
    },
    {
      titulo: 'Hábitos y estrategias de estudio',
      texto:
        'Trabajo autónomo, técnicas de investigación y pensamiento crítico para seguir aprendiendo siempre.',
    },
    {
      titulo: 'Liderazgo y ciudadanía',
      texto: 'Valores, convivencia democrática y compromiso con su entorno social y cultural.',
    },
  ];

  readonly areas: { nombre: string; detalle?: string }[] = [
    { nombre: 'Comunicación' },
    { nombre: 'Lenguaje' },
    { nombre: 'Comprensión Lingüística' },
    { nombre: 'Literatura' },
    { nombre: 'Razonamiento Verbal' },
    { nombre: 'Inglés' },
    {
      nombre: 'Matemática',
      detalle: 'Aritmética, Álgebra, Geometría, Trigonometría y Razonamiento Matemático',
    },
    { nombre: 'Ciencia y Tecnología', detalle: 'Biología, Física y Química' },
    {
      nombre: 'Ciencias Sociales',
      detalle: 'Historia del Perú y Universal, Geografía y Economía',
    },
    { nombre: 'Desarrollo Personal y Ciudadanía' },
    { nombre: 'Educación Religiosa' },
    { nombre: 'Arte y Cultura' },
    { nombre: 'Educación Física' },
    { nombre: 'Educación para el Trabajo' },
    { nombre: 'Tutoría y Orientación Educativa' },
  ];

  readonly talleres = ['Oratoria', 'Ajedrez', 'Etiqueta Social', 'Básquet', 'Vóley', 'Canto'];

  constructor() {
    aparecerAlBajar();
  }
}
