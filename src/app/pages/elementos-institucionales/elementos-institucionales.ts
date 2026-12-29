import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto } from '../../shared/foto';

interface Elemento {
  titulo: string;
  texto: string;
  /** Lado del escudo en el que va el texto. */
  lado: 'izquierda' | 'derecha';
  /** Punto del escudo que señala, en % del ancho y del alto de la imagen. */
  x: number;
  y: number;
}

@Component({
  selector: 'app-elementos-institucionales',
  imports: [RouterLink, Cabecera, Cierre],
  templateUrl: './elementos-institucionales.html',
  styleUrl: './elementos-institucionales.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementosInstitucionales {
  readonly fotoCierre: Foto = {
    src: '/assets/inicio/cierre-patio.webp',
    srcset: '/assets/inicio/cierre-patio-960.webp 960w, /assets/inicio/cierre-patio.webp 1646w',
    alt: 'Patio interior del colegio, con jardín y tres pisos de aulas, iluminado de noche',
    ancho: 1646,
    alto: 1015,
    encuadre: '50% 60%',
  };

  readonly elementos: Elemento[] = [
    {
      titulo: 'La estrella',
      texto:
        'Representa la renovación y el nacimiento de una propuesta educativa basada en estándares mundiales.',
      lado: 'izquierda',
      x: 19,
      y: 24,
    },
    {
      titulo: 'La cruz',
      texto: 'Es señal de nuestro compromiso con los valores cristianos que promovemos.',
      lado: 'derecha',
      x: 50,
      y: 12,
    },
    {
      titulo: 'El azul',
      texto: 'Representa la confianza que brindamos a nuestra comunidad educativa.',
      lado: 'derecha',
      x: 87,
      y: 35.5,
    },
    {
      titulo: 'El gris',
      texto: 'Representa nuestra trayectoria, madurez y conocimiento del sector educativo.',
      lado: 'derecha',
      x: 70.5,
      y: 84,
    },
    {
      titulo: 'El rojo',
      texto:
        'Refleja el entusiasmo de nuestra propuesta educativa y la juventud y fuerza de nuestros estudiantes.',
      lado: 'izquierda',
      x: 32,
      y: 81,
    },
    {
      titulo: 'El blanco',
      texto:
        'Representa la modernidad que buscamos forjar mediante la implementación de la tecnología.',
      lado: 'derecha',
      x: 88,
      y: 59,
    },
    {
      titulo: 'Las letras SML',
      texto:
        'Inspiradas en la patrona del colegio, Santa María Laura de Jesús Montoya Upegui.',
      lado: 'izquierda',
      x: 14,
      y: 58,
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
