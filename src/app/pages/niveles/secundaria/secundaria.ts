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
    '/assets/secundaria/dia-del-logro',
    1900,
    928,
    'Estudiantes de Secundaria preparan su trabajo de Ciencia y Tecnología en el Día del Logro',
    '50% 65%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/nuestras-metas/sala-computo',
    1596,
    790,
    'Sala de cómputo del colegio, amplia y con luz natural',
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
