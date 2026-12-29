import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Foto, fotoGrande } from '../../../shared/foto';
import { VISITA_URL } from '../../../shared/site-config';

interface Escena {
  id: string;
  /** Nombre corto, para el índice. */
  nombre: string;
  titulo: string;
  texto: string;
  foto: Foto;
  /** Punto de la foto (de 0 a 1) por el que se abre el ambiente siguiente: una puerta, una ventana… */
  salida: [x: number, y: number];
}

/** Tamaño y posición de una foto cuando cubre toda la pantalla. */
interface Encaje {
  ancho: number;
  alto: number;
  desde: [x: number, y: number];
  hasta: [x: number, y: number];
}

const FOTOS = '/assets/infraestructura';

/** Parte del paso entre dos ambientes en la que la puerta aún no ha empezado a abrirse. */
const ESPERA = 0.4;

const limitar = (n: number) => Math.min(1, Math.max(0, n));
const entre = (a: number, b: number, k: number) => a + (b - a) * k;
const suave = (n: number) => {
  const k = limitar(n);
  return k * k * (3 - 2 * k);
};

/**
 * Recorrido por el colegio: al bajar por la página, cada ambiente se abre desde una puerta o una
 * ventana del anterior. Si el dispositivo pide menos movimiento, o la pantalla es muy baja, el CSS
 * deja las fotos una debajo de otra y este código no interviene.
 */
@Component({
  selector: 'app-recorrido',
  imports: [RouterLink],
  templateUrl: './recorrido.html',
  styleUrl: './recorrido.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Recorrido {
  readonly visitaUrl = VISITA_URL;
  readonly activa = signal(0);

  readonly escenas: Escena[] = [
    {
      id: 'fachada',
      nombre: 'Fachada',
      titulo: 'Recorre el colegio por dentro',
      texto:
        'Entra por la puerta principal y conoce los espacios donde nuestros estudiantes aprenden, juegan y conviven cada día.',
      foto: fotoGrande(
        '/assets/historia/fachada',
        1861,
        985,
        'Fachada del Colegio Santa María Laura en Abancay',
      ),
      salida: [0.74, 0.56],
    },
    {
      id: 'entrada',
      nombre: 'Entrada',
      titulo: 'Entrada principal',
      texto:
        'Aquí empieza cada jornada. Recibimos a los estudiantes y a sus familias, y cuidamos quién ingresa al colegio.',
      foto: fotoGrande(
        '/assets/nuestra-institucion/entrada',
        1690,
        880,
        'Entrada principal, con plantas y una puerta blanca al fondo',
      ),
      salida: [0.8, 0.62],
    },
    {
      id: 'recepcion',
      nombre: 'Recepción',
      titulo: 'Recepción y oficinas',
      texto:
        'El equipo directivo y administrativo atiende aquí las consultas de estudiantes y familias.',
      foto: fotoGrande(`${FOTOS}/recepcion`, 1465, 1140, 'Mostrador de la recepción y sillón de espera'),
      salida: [0.26, 0.18],
    },
    {
      id: 'patio',
      nombre: 'Patio interior',
      titulo: 'Patio interior',
      texto:
        'Las aulas dan a un patio con jardín, un lugar tranquilo para conversar y convivir entre clases.',
      foto: fotoGrande(
        '/assets/inicio/cierre-patio',
        1646,
        1015,
        'Patio interior con jardín, rodeado por los pasillos de cada piso',
      ),
      salida: [0.62, 0.76],
    },
    {
      id: 'aulas',
      nombre: 'Aulas',
      titulo: 'Aulas',
      texto:
        'Son amplias, bien iluminadas y con proyector. El mobiliario y los recursos se eligen según la edad de cada grado.',
      foto: fotoGrande(
        '/assets/nuestra-institucion/aula',
        1475,
        1040,
        'Aula con carpetas azules y proyector',
      ),
      salida: [0.55, 0.44],
    },
    {
      id: 'computo',
      nombre: 'Cómputo',
      titulo: 'Sala de cómputo',
      texto:
        'Una sala amplia y con luz natural, donde los estudiantes aprenden a usar la tecnología para investigar y crear.',
      foto: fotoGrande(
        '/assets/nuestras-metas/sala-computo',
        1596,
        790,
        'Sala de cómputo con varias filas de computadoras y grandes ventanas',
      ),
      salida: [0.72, 0.17],
    },
    {
      id: 'pasillos',
      nombre: 'Pasillos',
      titulo: 'Pasillos y casilleros',
      texto:
        'Los casilleros tienen llave y están junto a las aulas, para que nadie cargue con más de lo necesario.',
      foto: fotoGrande(`${FOTOS}/pasillo`, 1639, 779, 'Pasillo con casilleros junto a las aulas'),
      salida: [0.76, 0.28],
    },
    {
      id: 'inicial',
      nombre: 'Inicial',
      titulo: 'Ambientes de Inicial',
      texto:
        'Los más pequeños tienen rincones de juego propios para aprender tocando, imaginando y compartiendo.',
      foto: fotoGrande(`${FOTOS}/inicial`, 1428, 735, 'Una niña de Inicial juega en la cocinita del aula'),
      salida: [0.5, 0.6],
    },
    {
      id: 'juegos',
      nombre: 'Juegos',
      titulo: 'Área de juegos',
      texto:
        'Un espacio para trepar, moverse y hacer amigos, que acompaña el desarrollo motor de los niños.',
      foto: fotoGrande(`${FOTOS}/juegos`, 1485, 910, 'Un niño de Inicial en el área de juegos del colegio'),
      salida: [0.24, 0.42],
    },
    {
      id: 'losa',
      nombre: 'Losa deportiva',
      titulo: 'Losa deportiva',
      texto:
        'Educación física, formaciones y celebraciones: aquí se reúne toda la comunidad laureana.',
      foto: fotoGrande(
        `${FOTOS}/losa`,
        1660,
        1030,
        'Estudiantes bailan en la losa deportiva durante la serenata de aniversario, ante las familias',
      ),
      salida: [0.5, 0.5],
    },
  ];

  private readonly seccion = viewChild.required<ElementRef<HTMLElement>>('seccion');
  private readonly pantalla = viewChild.required<ElementRef<HTMLElement>>('pantalla');
  private readonly indice = viewChild.required<ElementRef<HTMLElement>>('indice');

  private capas: { marco: HTMLElement; img: HTMLElement; texto: HTMLElement }[] = [];
  private encajes: Encaje[] = [];
  private inmersivo = false;
  private ancho = 0;
  private alto = 0;
  private paso = 1;
  private pendiente = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.capas = [...this.pantalla().nativeElement.querySelectorAll('.rec__escena')].map((el) => ({
        marco: el.querySelector<HTMLElement>('.rec__marco')!,
        img: el.querySelector('img')!,
        texto: el.querySelector<HTMLElement>('.rec__texto')!,
      }));

      const pedir = () => {
        this.pendiente ||= requestAnimationFrame(() => {
          this.pendiente = 0;
          this.pintar();
        });
      };
      const medir = () => {
        this.medir();
        this.pintar();
      };
      const tamano = new ResizeObserver(medir);
      const movimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

      tamano.observe(this.pantalla().nativeElement);
      window.addEventListener('scroll', pedir, { passive: true });
      movimiento.addEventListener('change', medir);
      medir();

      const inicial = this.escenas.findIndex((e) => `#${e.id}` === location.hash);
      if (inicial > 0) this.desplazar(inicial, 'instant');

      destroyRef.onDestroy(() => {
        tamano.disconnect();
        window.removeEventListener('scroll', pedir);
        movimiento.removeEventListener('change', medir);
        cancelAnimationFrame(this.pendiente);
      });
    });
  }

  ir(evento: MouseEvent, i: number): void {
    // Ctrl, Cmd o Mayús + clic: que el navegador lo abra en otra pestaña
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    // Entre ambientes lejanos no se pasa por todos los del medio
    const cerca = Math.abs(i - this.activa()) <= 1;
    this.desplazar(i, this.inmersivo && cerca ? 'smooth' : 'instant');
  }

  private desplazar(i: number, behavior: ScrollBehavior): void {
    if (!this.inmersivo) {
      document.getElementById(this.escenas[i].id)?.scrollIntoView({ behavior });
      return;
    }
    const inicio = this.seccion().nativeElement.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: inicio + i * this.paso, behavior });
  }

  /** Calcula cómo encaja cada foto en la pantalla y desde dónde hasta dónde se mueve. */
  private medir(): void {
    const seccion = this.seccion().nativeElement;
    const pantalla = this.pantalla().nativeElement;
    const estilo = getComputedStyle(seccion);
    this.inmersivo = estilo.getPropertyValue('--inmersivo').trim() === '1';

    if (!this.inmersivo) {
      for (const { marco, img, texto } of this.capas) {
        for (const el of [marco, img, texto]) el.removeAttribute('style');
      }
      return;
    }

    this.ancho = pantalla.clientWidth;
    this.alto = pantalla.clientHeight;
    this.paso = (seccion.offsetHeight - this.alto) / (this.escenas.length - 1);

    // En un teléfono en vertical la foto ocupa solo la parte de arriba
    const altoFoto = this.alto * Number(estilo.getPropertyValue('--foto'));
    this.encajes = this.escenas.map(({ foto: f, salida: [sx, sy] }, i) => {
      const escala = Math.max(this.ancho / f.ancho, altoFoto / f.alto);
      const ancho = f.ancho * escala;
      const alto = f.alto * escala;
      const dentro = (centro: number, total: number, visible: number) =>
        Math.min(0, Math.max(visible - total, visible / 2 - centro * total));
      const x = dentro(sx, ancho, this.ancho);

      const img = this.capas[i].img;
      img.style.width = `${ancho}px`;
      img.style.height = `${alto}px`;
      img.style.transformOrigin = `${sx * 100}% ${sy * 100}%`;

      return {
        ancho,
        alto,
        // Empieza por el lado contrario a la salida: en un teléfono se llega a ver toda la foto.
        // La fachada no se mueve, para que se lea el nombre del colegio desde el principio.
        desde: [i === 0 ? x : sx > 0.5 ? 0 : this.ancho - ancho, (altoFoto - alto) / 2],
        hasta: [x, dentro(sy, alto, altoFoto)],
      };
    });
  }

  private pintar(): void {
    if (!this.inmersivo) return;
    const ultima = this.escenas.length - 1;
    const bajado = -this.seccion().nativeElement.getBoundingClientRect().top;
    const t = Math.min(ultima, Math.max(0, bajado / this.paso));

    this.capas.forEach(({ marco, img, texto }, i) => {
      const a = t - i;
      const visible = i === 0 ? a < 1 : a > ESPERA - 1 && a < 1;
      marco.style.visibility = visible ? 'visible' : 'hidden';

      const opacidad =
        Math.min(i === 0 ? 1 : limitar((a + 0.12) / 0.14), i === ultima ? 1 : limitar((0.42 - a) / 0.14));
      texto.style.opacity = String(visible ? opacidad : 0);
      // Los textos sin enlaces solo se ocultan a la vista: un lector de pantalla puede leerlos todos
      if (i === 0) texto.style.visibility = opacidad > 0 ? 'visible' : 'hidden';
      texto.style.transform = `translateY(${(1 - opacidad) * (a < 0 ? 20 : -20)}px)`;
      if (!visible) return;

      const entrando = suave((a + 1 - ESPERA) / (1 - ESPERA));
      const saliendo = suave((a - ESPERA) / (1 - ESPERA));
      const { desde, hasta } = this.encajes[i];
      const giro = suave(a / (ESPERA + 0.15));
      const zoom = a < 0 ? entre(1.22, 1, entrando) : 1 + 0.03 * limitar(a / ESPERA) + 1.1 * saliendo;
      img.style.transform = `translate3d(${entre(desde[0], hasta[0], giro)}px, ${entre(desde[1], hasta[1], giro)}px, 0) scale(${zoom})`;

      marco.style.clipPath = a < 0 ? this.puerta(i - 1, entrando) : 'none';
    });

    const activa = Math.min(ultima, Math.floor(t + 0.25));
    if (activa !== this.activa()) {
      this.activa.set(activa);
      this.mostrarEnIndice(activa);
    }
  }

  /** Recorte del ambiente que entra: una rendija en la salida del anterior que crece hasta cubrirlo todo. */
  private puerta(anterior: number, k: number): string {
    const { ancho, alto, hasta } = this.encajes[anterior];
    const [sx, sy] = this.escenas[anterior].salida;
    const x = hasta[0] + sx * ancho;
    const y = hasta[1] + sy * alto;
    const mitad = this.alto * 0.17;
    const lados = [
      Math.max(0, y - mitad),
      Math.max(0, this.ancho - x),
      Math.max(0, this.alto - y - mitad),
      Math.max(0, x),
    ].map((lado) => `${entre(lado, 0, k).toFixed(1)}px`);
    return `inset(${lados.join(' ')})`;
  }

  private mostrarEnIndice(i: number): void {
    const lista = this.indice().nativeElement.querySelector('ul')!;
    const punto = lista.children[i] as HTMLElement;
    lista.scrollTo({
      left: punto.offsetLeft - (lista.clientWidth - punto.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }
}
