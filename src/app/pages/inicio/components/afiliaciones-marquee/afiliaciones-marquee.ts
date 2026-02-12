import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

export interface Afiliacion {
  nombre: string;
  logo: string;
}

@Component({
  selector: 'app-afiliaciones-marquee',
  templateUrl: './afiliaciones-marquee.html',
  styleUrl: './afiliaciones-marquee.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfiliacionesMarquee {
  @Input() items: Afiliacion[] = [];
}
