import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MENU } from '../navegacion';
import { ADMISION, CONTACTO, INFORMES_URL } from '../site-config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
  readonly menu = MENU;
  readonly contacto = CONTACTO;
  readonly informesUrl = INFORMES_URL;
  readonly admisionAnio = ADMISION.anio;
}
