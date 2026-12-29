import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto, fotoGrande } from '../../shared/foto';
import { whatsappUrl } from '../../shared/site-config';

@Component({
  selector: 'app-comedor',
  imports: [Cabecera, Cierre],
  templateUrl: './comedor.html',
  styleUrl: './comedor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Comedor {
  readonly consultaUrl = whatsappUrl(
    'Hola Colegio Santa María Laura, quiero información sobre el servicio de comedor.',
  );

  /** Imagen generada: no hay fotos del comedor. Al tener una real, cambiarla y quitar el pie. */
  readonly fotoCabecera: Foto = {
    ...fotoGrande(
      '/assets/comedor/almuerzo',
      1500,
      1000,
      'Almuerzo con quinua, pollo a la plancha, ensalada, palta, una mandarina y un vaso de agua',
      '50% 62%',
    ),
    pie: 'Imagen referencial',
  };

  readonly fotoCierre = fotoGrande(
    '/assets/historia/patio',
    1470,
    1130,
    'Patio interior del colegio, con sus luces encendidas',
  );

  readonly cuidados = [
    {
      titulo: 'Menú balanceado',
      texto: 'Proteínas, carbohidratos, vitaminas y minerales en la proporción adecuada para cada edad.',
    },
    {
      titulo: 'Higiene y frescura',
      texto: 'Insumos frescos y control de la preparación, para que los alimentos sean seguros.',
    },
    {
      titulo: 'Compañía en la mesa',
      texto: 'Los estudiantes comen acompañados, en un ambiente que favorece los buenos hábitos y la convivencia.',
    },
    {
      titulo: 'Educación nutricional',
      texto: 'Enseñamos a comer mejor, con actividades para los estudiantes y también para sus familias.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
