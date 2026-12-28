import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { scrollToSection } from '../../shared/scroll-to-section';
import { ADMISION, CONTACTO } from '../../shared/site-config';

interface Requisito {
  texto: string;
  soloSecundaria?: boolean;
}

interface Precio {
  nivel: string;
  edad: string;
  pension: string;
  matricula: string;
  destacado?: boolean;
}

interface FAQ {
  pregunta: string;
  respuesta: string;
}

interface NivelMeta {
  id: 'inicial' | 'primaria' | 'secundaria';
  num: string;
  nombre: string;
  edad: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  grados: string;
  enfoque: string[];
  route: string;
}

interface ProcesoStep {
  num: string;
  titulo: string;
  descripcion: string;
}

interface Beneficio {
  valor: string;
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-admision',
  imports: [RouterLink, CommonModule],
  templateUrl: './admision.html',
  styleUrl: './admision.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Admision implements AfterViewInit, OnDestroy {
  /** Contact constants */
  readonly telefono = '+51 983 615 460';
  readonly telefonoRaw = '51983615460';
  readonly emailInfo = CONTACTO.emailInfo;
  readonly emailAdmision = CONTACTO.emailAdmision;
  readonly admisionAnio = ADMISION.anio;
  readonly scrollToSection = scrollToSection;
  readonly direccion = 'Av. 28 de Abril N° 126, Abancay';
  readonly direccionNota = 'A media cuadra del Coliseo Pueblo Libre';
  readonly whatsappMsg = encodeURIComponent(
    `Hola Colegio Santa María Laura, quiero información sobre el proceso de admisión ${ADMISION.anio}.`
  );

  /** Hero stats strip */
  readonly facts = [
    { value: String(ADMISION.anio), label: 'Año escolar' },
    { value: '3', label: 'Niveles educativos' },
    { value: '32', label: 'Años de trayectoria' },
    { value: '100%', label: 'Atención personalizada' },
  ];

  /** Niveles disponibles */
  readonly niveles: NivelMeta[] = [
    {
      id: 'inicial',
      num: '01',
      nombre: 'Inicial',
      edad: '3 a 5 años',
      titulo: 'Primeros pasos con afecto y propósito',
      descripcion:
        'Un nivel diseñado para acompañar la primera infancia con ambientes cálidos, juego estructurado y estímulos que favorecen el desarrollo cognitivo, afectivo y motor.',
      imagen: '/assets/inicial/inicial-hero.webp',
      grados: '3, 4 y 5 años',
      enfoque: ['Desarrollo afectivo', 'Juego educativo', 'Estimulación temprana'],
      route: '/niveles/inicial',
    },
    {
      id: 'primaria',
      num: '02',
      nombre: 'Primaria',
      edad: '6 a 11 años',
      titulo: 'Base académica sólida y formación integral',
      descripcion:
        'De primero a sexto grado: una etapa pensada para consolidar hábitos de estudio, razonamiento crítico y valores que preparan al estudiante para los desafíos de la secundaria.',
      imagen: '/assets/primaria/primaria-hero.webp',
      grados: '1° a 6° grado',
      enfoque: ['Hábitos de estudio', 'Razonamiento matemático', 'Comprensión lectora'],
      route: '/niveles/primaria',
    },
    {
      id: 'secundaria',
      num: '03',
      nombre: 'Secundaria',
      edad: '12 a 16 años',
      titulo: 'Preparación para la vida y la universidad',
      descripcion:
        'De primero a quinto año: un nivel exigente que combina rigor académico, formación en valores y acompañamiento vocacional para los retos del futuro profesional.',
      imagen: '/assets/secundaria/secundario-hero.webp',
      grados: '1° a 5° año',
      enfoque: ['Preparación preuniversitaria', 'Acompañamiento vocacional', 'Formación en valores'],
      route: '/niveles/secundaria',
    },
  ];

  /** Proceso de admisión — 5 pasos */
  readonly proceso: ProcesoStep[] = [
    {
      num: '01',
      titulo: 'Solicita información',
      descripcion:
        'Contáctanos por teléfono, WhatsApp o correo. Te brindaremos atención personalizada y resolveremos tus primeras dudas sobre el colegio.',
    },
    {
      num: '02',
      titulo: 'Reserva una visita',
      descripcion:
        'Agenda un recorrido guiado por nuestro campus. Conocerás las instalaciones, la propuesta educativa y al equipo directivo.',
    },
    {
      num: '03',
      titulo: 'Entrega de documentación',
      descripcion:
        'Presenta los requisitos completos de admisión. Nuestro equipo verifica la documentación y te acompaña en cada paso del expediente.',
    },
    {
      num: '04',
      titulo: 'Evaluación diagnóstica',
      descripcion:
        'Realizamos una evaluación orientativa, no eliminatoria, que nos permite conocer al estudiante y planificar su acompañamiento pedagógico.',
    },
    {
      num: '05',
      titulo: 'Matrícula y bienvenida',
      descripcion:
        'Confirmada la vacante, formalizas la matrícula con el pago correspondiente y das inicio a la experiencia educativa Santa María Laura.',
    },
  ];

  /** Requisitos — separated into generales y específicos */
  readonly requisitosGenerales: Requisito[] = [
    { texto: 'Ficha de admisión debidamente llenada' },
    { texto: 'Copia de DNI del alumno y de los padres o apoderados' },
    { texto: 'Partida de nacimiento original o copia legalizada' },
    { texto: 'Ficha única de matrícula del año anterior' },
    { texto: 'Constancia de no adeudo de la institución de procedencia' },
    { texto: 'Recibo de pago de derechos de admisión' },
  ];

  readonly requisitosEspecificos: Requisito[] = [
    { texto: 'Certificado de conducta (para postulantes a secundaria)', soloSecundaria: true },
    { texto: 'Libreta de notas del año en curso' },
    { texto: 'Dos fotografías tamaño carnet a color con fondo blanco' },
  ];

  /** Beneficios redesigned */
  readonly beneficios: Beneficio[] = [
    {
      valor: '10%',
      titulo: 'Descuento por hermanos',
      descripcion:
        'Aplicable en la pensión mensual del segundo y tercer hijo matriculado durante el mismo año escolar.',
    },
    {
      valor: '5%',
      titulo: 'Pago al contado',
      descripcion:
        'Descuento sobre el total de pensiones al cancelar el año escolar completo al inicio del periodo.',
    },
  ];

  /** Precios */
  readonly precios: Precio[] = [
    {
      nivel: 'Inicial',
      edad: '3 a 5 años',
      pension: '349',
      matricula: '265',
    },
    {
      nivel: 'Primaria',
      edad: '6 a 11 años',
      pension: '349',
      matricula: '265',
      destacado: true,
    },
    {
      nivel: 'Secundaria',
      edad: '12 a 16 años',
      pension: '349',
      matricula: '265',
    },
  ];

  /** ¿Qué incluye la pensión? — Para reforzar transparencia */
  readonly incluyePension = [
    'Clases regulares con docentes especializados',
    'Materiales educativos básicos del aula',
    'Uso de todas las instalaciones del campus',
    'Acompañamiento psicopedagógico',
    'Actividades formativas institucionales',
    'Seguimiento académico personalizado',
  ];

  /** FAQs */
  readonly faqs: FAQ[] = [
    {
      pregunta: `¿Cómo inicio el proceso de admisión ${ADMISION.anio}?`,
      respuesta:
        'Escríbenos por WhatsApp, teléfono o correo para conocer las vacantes disponibles y reservar una visita. Las vacantes son limitadas y se asignan por orden de inscripción; recomendamos contactarnos con anticipación.',
    },
    {
      pregunta: '¿Qué documentos necesito para la matrícula?',
      respuesta:
        'Necesitas la ficha de admisión, copia de DNI del alumno y padres o apoderados, partida de nacimiento, ficha de matrícula del año anterior, constancia de no adeudo, certificado de conducta (solo secundaria) y el recibo de pago.',
    },
    {
      pregunta: '¿Hay un examen de admisión eliminatorio?',
      respuesta:
        'No. Realizamos una evaluación diagnóstica que nos permite conocer el nivel académico del postulante y adaptar nuestro acompañamiento pedagógico. No es una prueba eliminatoria.',
    },
    {
      pregunta: '¿Qué descuentos ofrecen?',
      respuesta:
        'Aplicamos 10% de descuento en la pensión del segundo y tercer hijo matriculado, y 5% de descuento adicional por pago al contado de las pensiones del año.',
    },
    {
      pregunta: '¿Cuántas vacantes hay disponibles?',
      respuesta:
        'Mantenemos grupos reducidos para garantizar atención personalizada. Las vacantes son limitadas; te recomendamos contactarnos temprano para asegurar el cupo de tu hijo.',
    },
    {
      pregunta: '¿Puedo visitar el colegio antes de matricular?',
      respuesta:
        'Por supuesto. Ofrecemos visitas guiadas durante las cuales conocerás nuestras instalaciones, la propuesta educativa y podrás resolver todas tus dudas con nuestro equipo.',
    },
    {
      pregunta: '¿Qué incluye la pensión mensual?',
      respuesta:
        'La pensión incluye clases regulares, materiales educativos básicos, uso de instalaciones, actividades formativas institucionales y seguimiento psicopedagógico. Algunos servicios adicionales pueden tener costo extra.',
    },
    {
      pregunta: '¿Ofrecen servicio de transporte escolar?',
      respuesta:
        'Contamos con un servicio de transporte escolar opcional. Nuestro equipo de admisión te puede brindar información sobre rutas disponibles y tarifas vigentes.',
    },
  ];

  /** State */
  activeNivelId: NivelMeta['id'] = 'inicial';
  openFaq: number | null = null;

  private host = inject(ElementRef<HTMLElement>);
  private cdr = inject(ChangeDetectorRef);
  private platformId = inject(PLATFORM_ID);
  private revealObserver: IntersectionObserver | null = null;

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get activeNivel(): NivelMeta {
    return this.niveles.find((n) => n.id === this.activeNivelId) ?? this.niveles[0];
  }

  selectNivel(id: NivelMeta['id']): void {
    this.activeNivelId = id;
    this.cdr.markForCheck();
  }

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? null : index;
    this.cdr.markForCheck();
  }

  /** Builders for contact links */
  get whatsappUrl(): string {
    return `https://api.whatsapp.com/send?phone=${this.telefonoRaw}&text=${this.whatsappMsg}`;
  }
  get telUrl(): string {
    return `tel:+${this.telefonoRaw}`;
  }
  get mailtoAdmision(): string {
    return `mailto:${this.emailAdmision}?subject=Consulta%20de%20admisi%C3%B3n%20${this.admisionAnio}`;
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    queueMicrotask(() => {
      const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll('.js-reveal');
      nodes.forEach((el) => this.revealObserver?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }
}
