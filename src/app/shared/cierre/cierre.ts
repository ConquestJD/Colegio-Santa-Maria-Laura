import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Foto } from '../foto';
import { ADMISION, VISITA_URL } from '../site-config';

/** Final de cada página: una foto del colegio y la invitación a visitarlo. */
@Component({
  selector: 'app-cierre',
  imports: [RouterLink],
  templateUrl: './cierre.html',
  styleUrl: './cierre.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cierre {
  readonly titulo = input.required<string>();
  readonly texto = input.required<string>();
  readonly foto = input.required<Foto>();
  /** Enlace junto al botón de la visita. */
  readonly enlace = input({ ruta: '/admision', texto: `Ver admisión ${ADMISION.anio}` });

  readonly visitaUrl = VISITA_URL;
}
