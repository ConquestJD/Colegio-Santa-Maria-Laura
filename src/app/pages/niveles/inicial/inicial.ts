import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../../shared/aparecer';
import { Cabecera } from '../../../shared/cabecera/cabecera';
import { Cierre } from '../../../shared/cierre/cierre';
import { Foto, fotoGrande } from '../../../shared/foto';

@Component({
  selector: 'app-inicial',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './inicial.html',
  styleUrl: './inicial.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inicial {
  readonly fotoCabecera = fotoGrande(
    '/assets/fotos/inicial-bloques-abc',
    1900,
    1198,
    'Tres estudiantes de Inicial saludan detrás de unos bloques de madera con letras',
    '50% 32%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/fotos/inicial-cubos',
    1900,
    1267,
    'Una niña de Inicial sonríe con unos cubos de colores en las manos',
    '50% 60%',
  );

  readonly experiencias = [
    {
      titulo: 'Lenguaje y comunicación',
      texto:
        'Aprenden a hablar con soltura, a escuchar a los demás y a acercarse a la lectura a través del juego.',
    },
    {
      titulo: 'Pensamiento lógico',
      texto:
        'Clasifican, ordenan, cuentan y resuelven pequeños problemas con materiales que pueden tocar y mover.',
    },
    {
      titulo: 'Educación emocional',
      texto:
        'Reconocen lo que sienten, se ponen en el lugar del otro, ganan autonomía y aprenden a convivir.',
    },
    {
      titulo: 'Desarrollo espiritual',
      texto: 'Se forman en valores y tienen sus primeros encuentros con la fe, con sensibilidad y respeto.',
    },
  ];

  readonly areas = [
    'Matemáticas',
    'Comunicación',
    'Personal Social',
    'Ciencia y Tecnología',
    'Psicomotricidad',
    'Formación Religiosa',
    'Arte',
    'Taller de Inglés',
    'Tecnologías de la información (TIC)',
  ];

  readonly momentos: (Foto & { pie: string })[] = [
    {
      src: '/assets/inicial/primavera.webp',
      alt: 'Niños de Inicial disfrazados de animales y flores, sentados durante la fiesta de la primavera',
      ancho: 1000,
      alto: 625,
      pie: 'Bienvenida a la primavera',
    },
    {
      src: '/assets/inicio/nivel-inicial.webp',
      alt: 'Una profesora y dos niños de 3 años hacen un experimento en la Feria de Ciencias',
      ancho: 1146,
      alto: 889,
      pie: 'Feria de Ciencias, 3 años',
    },
    {
      src: '/assets/inicial/dia-del-nino.webp',
      alt: 'Niños corren por un campo de césped rodeado de árboles y cerros',
      ancho: 1085,
      alto: 820,
      pie: 'Celebración del Día del Niño',
    },
    {
      src: '/assets/fotos/inicial-cuento.webp',
      alt: 'Una educadora lee un libro grande de cuentos con una niña sentada en sus rodillas',
      ancho: 1400,
      alto: 952,
      pie: 'Lectura de un cuento en el aula',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
