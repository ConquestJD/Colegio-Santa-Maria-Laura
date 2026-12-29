import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aparecerAlBajar } from '../../shared/aparecer';
import { Cabecera } from '../../shared/cabecera/cabecera';
import { Cierre } from '../../shared/cierre/cierre';
import { Foto, fotoGrande } from '../../shared/foto';
import { scrollToSection } from '../../shared/scroll-to-section';
import { ADMISION, CONTACTO, whatsappUrl } from '../../shared/site-config';

interface Nivel {
  nombre: string;
  ruta: string;
  texto: string;
  foto: Foto;
  /** Un grado por cada edad cumplida al 31 de marzo. */
  grados: { edad: number; nombre: string }[];
}

/** Grados seguidos, a uno por año de edad. */
function grados(desde: number, cuantos: number, nombre: (orden: number) => string) {
  return Array.from({ length: cuantos }, (_, i) => ({ edad: desde + i, nombre: nombre(i + 1) }));
}

@Component({
  selector: 'app-admision',
  imports: [Cabecera, Cierre, RouterLink],
  templateUrl: './admision.html',
  styleUrl: './admision.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Admision {
  readonly admision = ADMISION;
  readonly contacto = CONTACTO;
  readonly irA = scrollToSection;

  readonly informesUrl = whatsappUrl(
    `Hola Colegio Santa María Laura, quiero información sobre el proceso de admisión ${ADMISION.anio}.`,
  );
  readonly correoUrl = `mailto:${CONTACTO.emailAdmision}?subject=${encodeURIComponent(`Consulta de admisión ${ADMISION.anio}`)}`;
  /** Partido por la arroba, que es donde puede saltar de línea en un móvil estrecho. */
  readonly correo = CONTACTO.emailAdmision.split('@');
  readonly mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Colegio Santa María Laura, ${CONTACTO.direccion}`)}`;

  readonly fotoCabecera = fotoGrande(
    '/assets/admision/estudiantes',
    1900,
    1113,
    'Estudiantes y familias del colegio sentados en las gradas de una losa deportiva',
    '50% 58%',
  );

  readonly fotoCierre = fotoGrande(
    '/assets/historia/fachada',
    1861,
    985,
    'Fachada del Colegio Santa María Laura en Abancay',
    '90% 60%',
  );

  /* ── Nivel según la edad ── */
  readonly niveles: Nivel[] = [
    {
      nombre: 'Inicial',
      ruta: '/niveles/inicial',
      texto:
        'Juego, afecto y movimiento en aulas cálidas, para que descubra, se exprese y crezca con confianza.',
      foto: fotoGrande(
        '/assets/infraestructura/inicial',
        1428,
        735,
        'Una niña de Inicial juega en la cocinita del aula',
        '40% 35%',
      ),
      grados: grados(3, 3, (n) => `Inicial de ${n + 2} años`),
    },
    {
      nombre: 'Primaria',
      ruta: '/niveles/primaria',
      texto:
        'Hábitos de estudio, comprensión lectora y razonamiento matemático: la base para llegar bien a Secundaria.',
      foto: fotoGrande(
        '/assets/primaria/dia-de-la-primaria',
        1900,
        1011,
        'Estudiantes de Primaria con su profesora en el Día de la Educación Primaria',
        '50% 30%',
      ),
      grados: grados(6, 6, (n) => `${n}.º de Primaria`),
    },
    {
      nombre: 'Secundaria',
      ruta: '/niveles/secundaria',
      texto:
        'Un nivel exigente, con preparación para la universidad, orientación vocacional y formación en valores.',
      foto: fotoGrande(
        '/assets/educacion-formativa/exposicion',
        1900,
        937,
        'Estudiantes de Secundaria exponen sus trabajos de Matemática y Comunicación a sus compañeros',
        '50% 60%',
      ),
      grados: grados(12, 5, (n) => `${n}.º de Secundaria`),
    },
  ];

  readonly edad = signal(6);
  readonly nivel = computed(
    () => this.niveles.find((n) => n.grados.some((g) => g.edad === this.edad())) ?? this.niveles[0],
  );
  readonly grado = computed(
    () => this.nivel().grados.find((g) => g.edad === this.edad())?.nombre ?? this.nivel().nombre,
  );
  readonly vacanteUrl = computed(() =>
    whatsappUrl(
      `Hola Colegio Santa María Laura, quiero preguntar por una vacante en ${this.grado()} para el año escolar ${ADMISION.anio}.`,
    ),
  );

  /* ── Proceso (los mismos pasos que resume Inicio) ── */
  readonly proceso = [
    {
      titulo: 'Solicita información',
      texto:
        'Escríbenos por WhatsApp, teléfono o correo. Te contamos qué vacantes hay y resolvemos tus primeras dudas.',
    },
    {
      titulo: 'Reserva una visita',
      texto:
        'Recorre el colegio con nosotros, conoce la propuesta educativa y conversa con el equipo directivo.',
    },
    {
      titulo: 'Entrega de documentación',
      texto: 'Presenta los documentos de admisión. Los verificamos y te acompañamos con el expediente.',
    },
    {
      titulo: 'Evaluación diagnóstica',
      texto:
        'Nos permite conocer a tu hijo y planificar cómo acompañarlo en clase. No es eliminatoria.',
    },
    {
      titulo: 'Matrícula y bienvenida',
      texto: `Con la vacante confirmada, pagas la matrícula y tu hijo queda inscrito para el año escolar ${ADMISION.anio}.`,
    },
  ];

  /* ── Requisitos ── */
  readonly requisitosGenerales = [
    'Ficha de admisión llenada',
    'Copia de DNI del alumno y de los padres o apoderados',
    'Partida de nacimiento original o copia legalizada',
    'Ficha única de matrícula del año anterior',
    'Constancia de no adeudo del colegio de procedencia',
    'Recibo de pago del derecho de admisión',
  ];

  readonly requisitosEspecificos: { nombre: string; detalle?: string }[] = [
    { nombre: 'Libreta de notas del año en curso' },
    { nombre: 'Dos fotos tamaño carnet, a color y con fondo blanco' },
    { nombre: 'Certificado de conducta', detalle: 'Solo para postular a Secundaria' },
  ];

  /* ── Pensión y matrícula ── */
  readonly pensiones = ADMISION.pension * ADMISION.pensionesAlAnio;
  readonly pensionHermano = ADMISION.pension * (1 - ADMISION.descuentoHermanos / 100);
  readonly pensionesContado = this.pensiones * (1 - ADMISION.descuentoContado / 100);

  readonly incluyePension = [
    'Clases con docentes especializados',
    'Materiales educativos básicos del aula',
    'Uso de todas las instalaciones',
    'Acompañamiento psicopedagógico',
    'Actividades formativas del colegio',
    'Seguimiento académico de cada estudiante',
  ];

  /** Monto en soles, con céntimos solo si hacen falta. */
  soles(monto: number): string {
    const redondo = Math.round(monto * 100) / 100;
    return `S/\u00A0${Number.isInteger(redondo) ? redondo : redondo.toFixed(2)}`;
  }

  /* ── Preguntas que no responde el resto de la página ── */
  readonly preguntas = [
    {
      pregunta: '¿Cuándo conviene postular?',
      respuesta:
        'Cuanto antes. Trabajamos con grupos reducidos, así que las vacantes son limitadas y se asignan por orden de inscripción.',
    },
    {
      pregunta: '¿Hay un examen de admisión eliminatorio?',
      respuesta:
        'No. Hacemos una evaluación diagnóstica para conocer el nivel académico de tu hijo y adaptar nuestro acompañamiento. Si hay una entrevista con los padres, tampoco es eliminatoria.',
    },
    {
      pregunta: '¿Podemos visitar el colegio antes de matricular?',
      respuesta:
        'Sí. En la visita guiada conocerás las instalaciones y la propuesta educativa, y podrás resolver tus dudas con nuestro equipo. Los sábados atendemos con cita previa.',
    },
    {
      pregunta: '¿Hay otros costos además de la pensión y la matrícula?',
      respuesta:
        'Está el derecho de admisión, y algunos servicios adicionales también pueden tener un costo. Pídenos el detalle cuando solicites información.',
    },
    {
      pregunta: '¿Ofrecen transporte escolar?',
      respuesta:
        'Sí, es un servicio opcional. Escríbenos y te informamos sobre las rutas disponibles y las tarifas vigentes.',
    },
  ];

  constructor() {
    aparecerAlBajar();
  }
}
