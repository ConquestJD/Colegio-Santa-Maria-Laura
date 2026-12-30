import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Estadisticas } from './estadisticas';

/** Pide permiso para contar la visita. App lo muestra solo si hay estadísticas configuradas. */
@Component({
  selector: 'app-aviso-estadisticas',
  imports: [RouterLink],
  templateUrl: './aviso-estadisticas.html',
  styleUrl: './aviso-estadisticas.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvisoEstadisticas {
  readonly estadisticas = inject(Estadisticas);
}
