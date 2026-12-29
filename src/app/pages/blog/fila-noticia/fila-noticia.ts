import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPost, fechaLarga } from '../data/blog-posts';

/** Una noticia dentro de una lista: `<li [app-fila-noticia]="noticia"></li>`. */
@Component({
  selector: 'li[app-fila-noticia]',
  imports: [RouterLink],
  templateUrl: './fila-noticia.html',
  styleUrl: './fila-noticia.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.sin-foto]': '!noticia().foto' },
})
export class FilaNoticia {
  readonly noticia = input.required<BlogPost>({ alias: 'app-fila-noticia' });
  readonly fechaLarga = fechaLarga;
}
