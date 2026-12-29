import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto, fotoGrande } from '../../shared/foto';
import { Recorrido } from './recorrido/recorrido';

const FOTOS = '/assets/infraestructura';

@Component({
  selector: 'app-infraestructura',
  imports: [Cierre, Recorrido],
  templateUrl: './infraestructura.html',
  styleUrl: './infraestructura.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Infraestructura {
  readonly fotos: (Foto & { pie: string })[] = [
    {
      src: `${FOTOS}/casilleros.webp`,
      alt: 'Estudiantes de Secundaria junto a los casilleros, en un pasillo abierto al patio',
      ancho: 750,
      alto: 480,
      pie: 'Un cambio de clase en los pasillos',
    },
    {
      src: `${FOTOS}/exposicion.webp`,
      alt: 'Una estudiante expone ante su profesor junto a la pantalla del aula',
      ancho: 752,
      alto: 480,
      pie: 'Una exposición en el aula',
    },
    {
      src: `${FOTOS}/proyeccion.webp`,
      alt: 'Familias sentadas en el patio durante una charla de bienvenida',
      ancho: 750,
      alto: 480,
      pie: 'Charla de bienvenida en el patio',
    },
    {
      src: `${FOTOS}/computo-clase.webp`,
      alt: 'Estudiantes trabajan en la sala de cómputo con su profesora',
      ancho: 750,
      alto: 480,
      pie: 'Clase en la sala de cómputo',
    },
  ];

  readonly cuidados = [
    {
      titulo: 'Control de ingreso',
      texto:
        'Registramos a los visitantes y acompañamos la entrada y la salida de los estudiantes durante la jornada.',
    },
    {
      titulo: 'Preparación ante emergencias',
      texto:
        'Tenemos planes de evacuación, zonas señalizadas y simulacros para que todos sepan cómo actuar.',
    },
    {
      titulo: 'Mantenimiento permanente',
      texto:
        'Cuidamos a diario las aulas, el mobiliario y las instalaciones para que estén siempre en buen estado.',
    },
    {
      titulo: 'Comodidad para todos',
      texto:
        'La luz, la ventilación y el orden de cada ambiente están pensados para que todo estudiante se sienta bienvenido.',
    },
  ];

  readonly fotoCierre = fotoGrande(
    '/assets/historia/patio',
    1470,
    1130,
    'Patio interior del colegio, con sus luces encendidas',
  );

  constructor() {
    aparecerAlBajar();
  }
}
