import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Foto } from '../foto';

/**
 * Principio de una página interior: ruta, título, presentación y una foto a todo lo ancho.
 * Lo que se escriba dentro de la etiqueta (botones, por ejemplo) sale bajo la presentación.
 */
@Component({
  selector: 'app-cabecera',
  imports: [RouterLink],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cabecera {
  /** Grupo del menú al que pertenece la página, si lo tiene. */
  readonly grupo = input<string>();
  /** Nombre de la página en el menú. */
  readonly pagina = input.required<string>();
  readonly titulo = input.required<string>();
  readonly texto = input.required<string>();
  readonly foto = input<Foto>();
}
