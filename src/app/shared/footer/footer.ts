import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADMISION, CONTACTO } from '../site-config';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  label: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly currentYear = new Date().getFullYear();

  readonly telefono = '+51 983 615 460';
  readonly telefonoRaw = '51983615460';
  readonly email = CONTACTO.emailInfo;
  readonly admisionAnio = ADMISION.anio;
  readonly direccion = 'Av. 28 de Abril N° 126, Abancay';
  readonly direccionDetalle = 'A media cuadra del Coliseo Pueblo Libre';
  readonly horario = 'Lun-Vie: 8:00-14:00 / 16:00-18:00';
  readonly horarioSabado = 'Sáb: 9:00-13:00 (previa cita)';
  readonly facebookUrl = 'https://www.facebook.com/santamarialaura.edu.pe';
  readonly whatsappUrl =
    'https://api.whatsapp.com/send?phone=51983615460&text=' +
    encodeURIComponent(
      'Hola Colegio Santa María Laura, quiero más información sobre el colegio.'
    );

  readonly columns: FooterColumn[] = [
    {
      label: 'Institución',
      links: [
        { label: 'Inicio', href: '/' },
        { label: 'Historia', href: '/historia' },
        { label: 'Nuestra Institución', href: '/nuestra-institucion' },
        { label: 'Nuestras Metas', href: '/nuestras-metas' },
        { label: 'Elementos Institucionales', href: '/elementos-institucionales' },
        { label: 'Infraestructura', href: '/infraestructura' },
      ],
    },
    {
      label: 'Niveles',
      links: [
        { label: 'Inicial', href: '/niveles/inicial' },
        { label: 'Primaria', href: '/niveles/primaria' },
        { label: 'Secundaria', href: '/niveles/secundaria' },
      ],
    },
    {
      label: 'Servicios',
      links: [
        { label: 'Educación Formativa', href: '/educacion-formativa' },
        { label: 'Educación Diferenciada', href: '/educacion-diferenciada' },
        { label: 'Formación de Familia', href: '/formacion-de-familia' },
        { label: 'Formación de Valores', href: '/formacion-de-valores' },
        { label: 'Biblioteca', href: '/biblioteca' },
        { label: 'Comedor', href: '/comedor' },
        { label: 'Psicopedagógica', href: '/psicopedagogica' },
      ],
    },
  ];
}
