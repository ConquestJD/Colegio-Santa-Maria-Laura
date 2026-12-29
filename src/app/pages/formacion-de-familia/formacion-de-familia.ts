import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { fotoGrande } from '../../shared/foto';

@Component({
  selector: 'app-formacion-de-familia',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './formacion-de-familia.html',
  styleUrl: './formacion-de-familia.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormacionDeFamilia {
  readonly fotoCabecera = fotoGrande(
    '/assets/formacion-de-familia/serenata',
    1700,
    1050,
    'Estudiantes bailan con trajes típicos ante las familias en la serenata de aniversario',
    '50% 35%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/inicio/cierre-patio',
    1646,
    1015,
    'Patio interior del colegio, con jardín y pasillos en cada piso',
  );

  readonly rasgos = [
    {
      titulo: 'Son los primeros educadores',
      texto: 'Asumen esa responsabilidad con coherencia y están dispuestos a seguir formándose para cumplirla.',
    },
    {
      titulo: 'Viven los valores cristianos en libertad',
      texto: 'Animan a sus hijos a vivir de acuerdo con la fe, en un ambiente de libertad y respeto.',
    },
    {
      titulo: 'Educan con el ejemplo',
      texto: 'Cuidan las buenas relaciones en casa y hacen del hogar un lugar donde también se aprende.',
    },
    {
      titulo: 'Se identifican con el colegio',
      texto: 'Conocen nuestro modelo educativo, sus principios y sus normas, y actúan en coherencia con ellos.',
    },
    {
      titulo: 'Participan',
      texto: 'Colaboran con la comunidad escolar y apoyan las iniciativas para mejorar el colegio.',
    },
    {
      titulo: 'Cumplen lo acordado',
      texto: 'Son puntuales y responsables con los compromisos que asumen con la institución.',
    },
    {
      titulo: 'Son abiertos y solidarios',
      texto: 'Tratan con respeto a las demás familias y se integran en la labor educativa del colegio.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
