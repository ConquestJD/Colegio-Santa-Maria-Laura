import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-educacion-diferenciada',
  imports: [Cabecera, Cierre],
  templateUrl: './educacion-diferenciada.html',
  styleUrl: './educacion-diferenciada.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducacionDiferenciada {
  readonly fotoCabecera = fotoGrande(
    '/assets/educacion-diferenciada/cabecera',
    1900,
    1048,
    'Cuatro niños de Primaria en el escenario, cada uno con su propio vestuario e instrumento',
    '50% 45%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/fotos/primaria-lectura',
    1500,
    1136,
    'Un alumno de Primaria sonríe con un libro abierto sobre su carpeta',
    '50% 25%',
  );

  readonly tareas = [
    {
      titulo: 'Coordina a los profesores',
      texto: 'Procura que todos trabajen en la misma dirección con cada estudiante.',
    },
    {
      titulo: 'Asesora a los padres',
      texto: 'Los orienta personalmente en la educación que dan en casa.',
    },
  ];

  readonly pilares = [
    {
      titulo: 'Exigencia académica',
      texto: 'El trabajo y el estudio personal de cada estudiante son el eje de su aprendizaje.',
    },
    {
      titulo: 'Desarrollo integral',
      texto: 'Cuidamos el cuerpo, los afectos y la inteligencia según el nivel y el perfil de cada estudiante.',
    },
    {
      titulo: 'Aprender a aprender',
      texto: 'Enseñamos a pensar, a organizar el estudio y a dirigir la propia formación.',
    },
    {
      titulo: 'Recursos al servicio de la familia',
      texto: 'El colegio pone sus medios educativos a disposición de los padres, primeros educadores de sus hijos.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
