import { DOCUMENT, DestroyRef, Injectable, InjectionToken, inject, signal } from '@angular/core';
import { ESTADISTICAS } from '../site-config';

/** ID de medición de Google Analytics, o null si no se cuentan las visitas. */
export const ID_GA4 = new InjectionToken<string | null>('ID_GA4', {
  providedIn: 'root',
  factory: () => ESTADISTICAS.ga4,
});

export type Decision = 'si' | 'no';

const CLAVE = 'sml-estadisticas';

type VentanaGa = Window & { dataLayer?: unknown[] } & Record<string, unknown>;

/**
 * Cuenta las visitas y los contactos con Google Analytics, solo si el visitante acepta.
 * Hasta entonces no se descarga nada de Google ni se guarda ninguna cookie.
 */
@Injectable({ providedIn: 'root' })
export class Estadisticas {
  private readonly documento = inject(DOCUMENT);
  private readonly id = inject(ID_GA4);
  private readonly destroyRef = inject(DestroyRef);

  readonly configuradas = this.id !== null;
  /** Lo que ha elegido el visitante; null si todavía no ha respondido. */
  readonly decision = signal<Decision | null>(null);
  /** El aviso se muestra mientras sea true. */
  readonly porPreguntar = signal(false);

  private cargadas = false;

  /** Recupera lo que eligió el visitante en otra visita. Solo en el navegador. */
  iniciar(): void {
    if (!this.id) return;
    const guardada = this.leer();
    this.decision.set(guardada);
    if (guardada === 'si') this.cargar();
    this.porPreguntar.set(guardada === null);
  }

  decidir(decision: Decision): void {
    this.decision.set(decision);
    this.porPreguntar.set(false);
    this.guardar(decision);
    if (decision === 'si') this.cargar();
    else this.apagar();
  }

  /** Vuelve a mostrar el aviso, para cambiar de opinión. */
  preguntar(): void {
    this.porPreguntar.set(this.configuradas);
  }

  /** Cuenta la página actual. La llama App en cada cambio, con el título ya puesto. */
  pagina(): void {
    this.enviar('page_view', {
      page_location: this.documento.location.href,
      page_title: this.documento.title,
    });
  }

  private enviar(evento: string, datos: Record<string, string> = {}): void {
    if (this.cargadas && this.decision() === 'si') this.gtag('event', evento, datos);
  }

  private cargar(): void {
    const ventana = this.ventana();
    ventana[`ga-disable-${this.id}`] = false;
    if (!this.cargadas) {
      this.cargadas = true;
      ventana.dataLayer ??= [];
      this.gtag('js', new Date());
      this.gtag('config', this.id, {
        // Las páginas las cuenta App: Google leería el título de la página anterior.
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = this.documento.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${this.id}`;
      this.documento.head.appendChild(script);
      const contar = (event: Event) => this.contarContacto(event);
      this.documento.addEventListener('click', contar, true);
      this.destroyRef.onDestroy(() => this.documento.removeEventListener('click', contar, true));
    }
    this.pagina();
  }

  /** Deja de contar y borra las cookies de Google Analytics. */
  private apagar(): void {
    this.ventana()[`ga-disable-${this.id}`] = true;
    const { hostname } = this.documento.location;
    const dominios = ['', hostname, hostname.replace(/^www\./, '.')];
    for (const cookie of this.documento.cookie.split('; ')) {
      const nombre = cookie.split('=')[0];
      if (!nombre.startsWith('_ga')) continue;
      for (const dominio of dominios) {
        const en = dominio && `; domain=${dominio}`;
        this.documento.cookie = `${nombre}=; path=/${en}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
      }
    }
  }

  /** WhatsApp, teléfono y correo del colegio. Compartir una noticia por WhatsApp no cuenta. */
  private contarContacto(event: Event): void {
    const enlace = (event.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? '';
    if (enlace.startsWith('https://api.whatsapp.com/send?phone=')) this.enviar('contacto_whatsapp');
    else if (enlace.startsWith('tel:')) this.enviar('contacto_telefono');
    else if (enlace.startsWith('mailto:')) this.enviar('contacto_correo');
  }

  /** Google exige el objeto arguments, no una lista. */
  private gtag(..._: unknown[]): void {
    const { dataLayer } = this.ventana();
    // eslint-disable-next-line prefer-rest-params
    dataLayer?.push(arguments);
  }

  private ventana(): VentanaGa {
    return this.documento.defaultView as unknown as VentanaGa;
  }

  // Con las cookies bloqueadas, leer o escribir en localStorage da error.
  private leer(): Decision | null {
    try {
      const valor = localStorage.getItem(CLAVE);
      return valor === 'si' || valor === 'no' ? valor : null;
    } catch {
      return null;
    }
  }

  private guardar(decision: Decision): void {
    try {
      localStorage.setItem(CLAVE, decision);
    } catch {
      // Se le volverá a preguntar en la próxima visita.
    }
  }
}
