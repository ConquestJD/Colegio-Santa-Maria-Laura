import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADMISION } from '../../shared/site-config';

/** Página de error 404. public/.htaccess la sirve para cualquier dirección que no existe. */
@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  templateUrl: './no-encontrada.html',
  styleUrl: './no-encontrada.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoEncontrada {
  readonly paginas = [
    {
      nombre: `Admisión ${ADMISION.anio}`,
      detalle: 'Requisitos, pensión y matrícula',
      ruta: '/admision',
    },
    {
      nombre: 'Nuestra Institución',
      detalle: 'Identidad y organización',
      ruta: '/nuestra-institucion',
    },
    { nombre: 'Infraestructura', detalle: 'Espacios del colegio', ruta: '/infraestructura' },
    { nombre: 'Blog', detalle: 'Noticias del colegio', ruta: '/blog' },
  ];
}
