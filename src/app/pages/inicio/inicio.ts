import {
  Component,
  OnDestroy,
  ElementRef,
  AfterViewInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/* Sub-components kept / reused */
import { HeroVideo } from './components/hero-video/hero-video';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto } from '../../shared/foto';
import { ADMISION, whatsappUrl } from '../../shared/site-config';

/* ──────────────────────────────────────────────
   TYPES
   ────────────────────────────────────────────── */
interface Pillar {
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  link: string;
  linkText: string;
}

interface Nivel {
  nombre: string;
  rango: string;
  grados: string[];
  descripcion: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  link: string;
}

interface Diferenciador {
  title: string;
  description: string;
  link: string;
  linkText: string;
}

interface AdmisionStep {
  title: string;
  description: string;
}

interface Hito {
  anio: string;
  texto: string;
  resolucion: string;
}

interface Autoridad {
  nombre: string;
  texto: string;
  logo: string;
  ancho: number;
  alto: number;
}

interface Alianza {
  nombre: string;
  detalle?: string;
  logo: string;
  ancho: number;
  alto: number;
}

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, HeroVideo, Cierre],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements AfterViewInit, OnDestroy {
  /* ── Admission campaign ── */
  readonly admisionAnio = ADMISION.anio;
  readonly admissionDeadline = ADMISION.cierre;
  readonly informesUrl = whatsappUrl(
    `Hola Colegio Santa María Laura, quiero información sobre el proceso de admisión ${ADMISION.anio}.`
  );

  /* ──────────────────────────────────────────────
     HITOS (mismos datos que la cronología de /historia)
     ────────────────────────────────────────────── */
  hitos: Hito[] = [
    {
      anio: '1993',
      texto: 'Abrimos con el nivel Inicial',
      resolucion: 'Nº 0219-1993-DREA',
    },
    {
      anio: '1999',
      texto: 'Ampliamos a Primaria',
      resolucion: 'Nº 0685-1999-DREA',
    },
    {
      anio: '2007',
      texto: 'Completamos con Secundaria',
      resolucion: 'Nº 0180-2007-DREA',
    },
  ];

  /* ──────────────────────────────────────────────
     PILARES EDUCATIVOS
     ────────────────────────────────────────────── */
  pilares: Pillar[] = [
    {
      title: 'Acompañamiento personalizado',
      description:
        'Cada familia tiene una preceptora asignada, y un departamento psicopedagógico permanente apoya a estudiantes, padres y docentes.',
      image: '/assets/inicio/pilar-acompanamiento.webp',
      alt: 'Un docente señala un libro junto a un alumno que lee en su carpeta',
      width: 1122,
      height: 1280,
      link: '/psicopedagogica',
      linkText: 'Ver el área psicopedagógica',
    },
    {
      title: 'Excelencia académica',
      description:
        'Un programa exigente que prepara para la universidad. En el Día del Logro, los estudiantes presentan lo que han aprendido.',
      image: '/assets/inicio/pilar-excelencia.webp',
      alt: 'Alumna de secundaria muestra un experimento con un matraz y un globo',
      width: 540,
      height: 720,
      link: '/blog/segundo-dia-logro-colegio-santa-maria-laura',
      linkText: 'Ver el Día del Logro',
    },
    {
      title: 'Innovación educativa',
      description:
        'Aprendemos con proyectos que unen varias áreas y desarrollan el pensamiento crítico y el trabajo en equipo.',
      image: '/assets/inicio/pilar-innovacion.webp',
      alt: 'Estudiantes toman notas frente a un herbario hecho en clase',
      width: 540,
      height: 720,
      link: '/educacion-formativa',
      linkText: 'Ver cómo trabajamos',
    },
    {
      title: 'Formación en valores',
      description:
        'Educamos en la fe, la integridad y el compromiso. En la Navidad Laureana Solidaria llevamos apoyo a familias que lo necesitan.',
      image: '/assets/inicio/pilar-valores.webp',
      alt: 'Estudiantes sentados en una gradería con regalos para la campaña de Navidad',
      width: 540,
      height: 720,
      link: '/formacion-de-valores',
      linkText: 'Conocer nuestros valores',
    },
  ];

  /* ──────────────────────────────────────────────
     NIVELES EDUCATIVOS
     ────────────────────────────────────────────── */
  niveles: Nivel[] = [
    {
      nombre: 'Inicial',
      rango: '3 – 5 años',
      grados: ['3 años', '4 años', '5 años'],
      descripcion:
        'Aprenden jugando, con psicomotricidad, arte y taller de inglés desde los 3 años.',
      image: '/assets/inicio/nivel-inicial.webp',
      alt: 'Dos niños de Inicial hacen un experimento con su profesora en la Feria de Ciencias',
      width: 1146,
      height: 889,
      link: '/niveles/inicial',
    },
    {
      nombre: 'Primaria',
      rango: '6 – 11 años',
      grados: ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º'],
      descripcion:
        'Una base sólida en lectura y matemática, con tutoría y talleres de inglés, TIC y Makerspace para aprender haciendo.',
      image: '/assets/inicio/nivel-primaria.webp',
      alt: 'Un salón de Primaria con su profesora; un alumno sostiene un violín',
      width: 1200,
      height: 800,
      link: '/niveles/primaria',
    },
    {
      nombre: 'Secundaria',
      rango: '12 – 16 años',
      grados: ['1.º', '2.º', '3.º', '4.º', '5.º'],
      descripcion:
        'Ciencias y humanidades que preparan para la universidad, y talleres de oratoria, ajedrez, canto, básquet y vóley.',
      image: '/assets/inicio/nivel-secundaria.webp',
      alt: 'Estudiantes de Secundaria revisan sus trabajos de Ciencia y Tecnología',
      width: 1000,
      height: 799,
      link: '/niveles/secundaria',
    },
  ];

  /* ──────────────────────────────────────────────
     DIFERENCIADORES
     ────────────────────────────────────────────── */
  diferenciadores: Diferenciador[] = [
    {
      title: 'Docentes calificados',
      description:
        'Egresados de facultades de Educación, con asesoría pedagógica de universidades en convenio, del Perú y del extranjero.',
      link: '/educacion-formativa',
      linkText: 'Conocer los convenios',
    },
    {
      title: 'Infraestructura moderna',
      description:
        'Aulas con proyector, sala de cómputo, patios y un área de juegos para los más pequeños.',
      link: '/infraestructura',
      linkText: 'Recorrer las instalaciones',
    },
    {
      title: 'Biblioteca escolar',
      description:
        'Más de 3000 títulos, programas de lectura y espacios para estudiar a solas o en grupo.',
      link: '/biblioteca',
      linkText: 'Ver la biblioteca',
    },
    {
      title: 'Comedor escolar',
      description:
        'Menús diarios diseñados por nutricionistas, en un ambiente cómodo y supervisado.',
      link: '/comedor',
      linkText: 'Ver el comedor',
    },
  ];

  /* ──────────────────────────────────────────────
     ADMISIÓN (mismos pasos que la página /admision)
     ────────────────────────────────────────────── */
  admisionSteps: AdmisionStep[] = [
    {
      title: 'Solicita información',
      description:
        'Escríbenos por WhatsApp, teléfono o correo y resolvemos tus primeras dudas.',
    },
    {
      title: 'Reserva una visita',
      description:
        'Recorre el colegio con nosotros y conoce al equipo directivo.',
    },
    {
      title: 'Entrega de documentación',
      description:
        'Revisamos contigo los requisitos y te acompañamos con el expediente.',
    },
    {
      title: 'Evaluación diagnóstica',
      description:
        'Nos ayuda a conocer a tu hijo o hija. No es eliminatoria.',
    },
    {
      title: 'Matrícula y bienvenida',
      description:
        `Con la vacante confirmada, formalizas la matrícula para el año escolar ${ADMISION.anio}.`,
    },
  ];

  /* ──────────────────────────────────────────────
     RESPALDO INSTITUCIONAL
     (ancho y alto: medidas en pantalla; los archivos van al doble o más)
     ────────────────────────────────────────────── */
  autoridades: Autoridad[] = [
    {
      nombre: 'Ministerio de Educación',
      texto: 'Define las normas de la educación en todo el país.',
      logo: '/assets/inicio/afiliaciones/logo-minedu.webp',
      ancho: 264,
      alto: 53,
    },
    {
      nombre: 'DREA Apurímac',
      texto: `La Dirección Regional de Educación reconoció Inicial en ${this.hitos[0].anio}, Primaria en ${this.hitos[1].anio} y Secundaria en ${this.hitos[2].anio}.`,
      logo: '/assets/inicio/afiliaciones/logo-drea-apurimac.webp',
      ancho: 142,
      alto: 96,
    },
    {
      nombre: 'UGEL Abancay',
      texto:
        'La Unidad de Gestión Educativa Local supervisa los colegios públicos y privados de la zona.',
      logo: '/assets/inicio/afiliaciones/logo-ugel-abancay.webp',
      ancho: 116,
      alto: 116,
    },
  ];

  alianzas: Alianza[] = [
    {
      nombre: 'PerúEduca',
      logo: '/assets/inicio/afiliaciones/logo-perueduca.webp',
      ancho: 154,
      alto: 36,
    },
    {
      nombre: 'Compartir',
      logo: '/assets/inicio/afiliaciones/logo-compartir.webp',
      ancho: 158,
      alto: 33,
    },
    {
      nombre: 'Languages for Future',
      logo: '/assets/inicio/afiliaciones/logo-languages-for-future.webp',
      ancho: 78,
      alto: 86,
    },
    {
      nombre: 'Cienciano',
      detalle: 'Filial Abancay',
      logo: '/assets/inicio/afiliaciones/logo-cienciano.webp',
      ancho: 54,
      alto: 74,
    },
  ];

  readonly fotoCierre: Foto = {
    src: '/assets/inicio/cierre-patio.webp',
    srcset: '/assets/inicio/cierre-patio-960.webp 960w, /assets/inicio/cierre-patio.webp 1646w',
    alt: 'Patio interior del colegio, con jardín y tres pisos de aulas, iluminado de noche',
    ancho: 1646,
    alto: 1015,
  };

  /* ──────────────────────────────────────────────
     REVEAL ANIMATIONS (class-based, observer driven)
     ────────────────────────────────────────────── */
  private host = inject(ElementRef<HTMLElement>);
  private revealObserver: IntersectionObserver | null = null;

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    const nodes = (this.host.nativeElement as HTMLElement).querySelectorAll('.js-reveal');
    nodes.forEach((el) => this.revealObserver?.observe(el));
  }

  ngOnDestroy() {
    this.revealObserver?.disconnect();
  }
}
