import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Estadisticas } from '../../shared/estadisticas/estadisticas';
import { CONTACTO } from '../../shared/site-config';

/**
 * Política de privacidad. Si la web empieza a pedir datos (un formulario, por ejemplo) o a usar
 * otro servicio externo, hay que contarlo aquí y cambiar la fecha.
 */
@Component({
  selector: 'app-privacidad',
  imports: [Cabecera],
  templateUrl: './privacidad.html',
  styleUrl: './privacidad.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Privacidad {
  readonly contacto = CONTACTO;
  /** Con un espacio que no se parte, para que «N°» y «126» queden en la misma línea. */
  readonly direccion = CONTACTO.direccion.replace('N° ', 'N°\u00a0');
  readonly estadisticas = inject(Estadisticas);
  readonly correoUrl = `mailto:${CONTACTO.emailInfo}?subject=${encodeURIComponent('Mis datos personales')}`;
}
