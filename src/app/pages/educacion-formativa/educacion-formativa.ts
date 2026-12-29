import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-educacion-formativa',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './educacion-formativa.html',
  styleUrl: './educacion-formativa.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducacionFormativa {
  readonly fotoCabecera = fotoGrande(
    '/assets/educacion-formativa/exposicion',
    1900,
    937,
    'Estudiantes de Secundaria exponen sus trabajos de Matemática y Comunicación a sus compañeros',
    '50% 60%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/nuestras-metas/dia-del-logro',
    1900,
    835,
    'Estudiantes presentan un herbario a sus compañeros en el Día del Logro',
  );

  readonly capacidades = [
    'Pensamiento crítico',
    'Trabajo en equipo',
    'Creatividad e innovación',
    'Reflexión',
    'Aprendizaje autónomo en casa',
  ];

  readonly metodos = [
    {
      titulo: 'Metodologías activas',
      texto: 'El estudiante es el protagonista: participa en clase y entiende para qué le sirve lo que aprende.',
    },
    {
      titulo: 'Proyectos entre varias áreas',
      texto: 'Un mismo proyecto reúne conocimientos de distintos cursos y los conecta con la realidad.',
    },
    {
      titulo: 'Evaluación formativa',
      texto: 'La evaluación acompaña todo el proceso y permite corregir a tiempo, sin esperar a la nota final.',
    },
    {
      titulo: 'Tecnología educativa',
      texto: 'La usamos cuando ayuda a aprender mejor y a desarrollar competencias digitales.',
    },
    {
      titulo: 'Acompañamiento personalizado',
      texto: 'Reconocemos las fortalezas de cada estudiante y le damos el apoyo que necesita.',
    },
  ];

  readonly competencias = [
    {
      titulo: 'Conocimientos sólidos',
      texto: 'Dominio de todas las áreas, con profundidad y rigor, como base para los estudios superiores.',
    },
    {
      titulo: 'Habilidades para convivir',
      texto: 'Conocerse a sí mismo, comprender a los demás y comunicarse con respeto.',
    },
    {
      titulo: 'Pensamiento crítico',
      texto: 'Analizar y comparar la información antes de tomar una decisión.',
    },
    {
      titulo: 'Autonomía',
      texto: 'Hábitos de estudio, buen uso del tiempo y capacidad para seguir aprendiendo por cuenta propia.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
