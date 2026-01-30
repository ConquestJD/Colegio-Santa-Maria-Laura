import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Paso {
  titulo: string;
  descripcion: string;
}

interface Precio {
  nivel: string;
  edad: string;
  pension: string;
  matricula: string;
  inscripcion: string;
}

interface FAQ {
  pregunta: string;
  respuesta: string;
}

@Component({
  selector: 'app-admision',
  imports: [RouterLink, CommonModule],
  templateUrl: './admision.html',
  styleUrl: './admision.css',
})
export class Admision {
  selectedNivel: string | null = null;
  openFaq: number | null = null;

  pasos: Paso[] = [
    {
      titulo: 'Solicitud de Información',
      descripcion: 'Comunícate con nosotros por teléfono, email o WhatsApp para solicitar información sobre el proceso de admisión y vacantes disponibles.'
    },
    {
      titulo: 'Visita y Entrevista',
      descripcion: 'Agenda una visita guiada al colegio y una entrevista familiar para conocer nuestra propuesta educativa y resolver todas tus dudas.'
    },
    {
      titulo: 'Evaluación Diagnóstica',
      descripcion: 'El postulante realizará una evaluación diagnóstica acorde al grado solicitado para identificar su nivel académico y necesidades educativas.'
    },
    {
      titulo: 'Entrega de Documentación',
      descripcion: 'Presenta la documentación requerida: partida de nacimiento, DNI, certificados de estudios anteriores y ficha de inscripción completa.'
    },
    {
      titulo: 'Resultados y Matrícula',
      descripcion: 'Recibirás la comunicación de resultados. Si es aceptado, procede con el pago de matrícula e inscripción para asegurar tu vacante.'
    }
  ];

  precios: Precio[] = [
    {
      nivel: 'Inicial',
      edad: '3-5 años',
      pension: '350',
      matricula: '450',
      inscripcion: '200'
    },
    {
      nivel: 'Primaria',
      edad: '6-11 años',
      pension: '380',
      matricula: '500',
      inscripcion: '250'
    },
    {
      nivel: 'Secundaria',
      edad: '12-16 años',
      pension: '420',
      matricula: '550',
      inscripcion: '300'
    }
  ];

  faqs: FAQ[] = [
    {
      pregunta: '¿Cuándo inicia el proceso de admisión?',
      respuesta: 'El proceso de admisión para el año escolar 2026 inicia en el mes de octubre. Te recomendamos contactarnos con anticipación ya que las vacantes son limitadas.'
    },
    {
      pregunta: '¿Qué documentos necesito para la matrícula?',
      respuesta: 'Necesitas: partida de nacimiento del estudiante, DNI del estudiante y padres, certificados de estudios anteriores (si aplica), ficha de inscripción completa, y fotos tamaño carnet.'
    },
    {
      pregunta: '¿Hay algún examen de admisión?',
      respuesta: 'Realizamos una evaluación diagnóstica que nos permite conocer el nivel académico del postulante y adaptar nuestro apoyo educativo. No es un examen eliminatorio, sino una herramienta para brindar mejor atención.'
    },
    {
      pregunta: '¿Ofrecen becas o descuentos?',
      respuesta: 'Sí, ofrecemos programas de becas y descuentos para familias con múltiples hijos, casos especiales y estudiantes destacados. Consulta con nuestro equipo de admisión para más información.'
    },
    {
      pregunta: '¿Cuántas vacantes hay disponibles?',
      respuesta: 'Mantenemos grupos reducidos para garantizar una atención personalizada. Las vacantes son limitadas y se asignan por orden de inscripción. Te recomendamos contactarnos temprano.'
    },
    {
      pregunta: '¿Puedo visitar el colegio antes de matricular?',
      respuesta: '¡Por supuesto! Ofrecemos visitas guiadas donde podrás conocer nuestras instalaciones, metodología educativa y resolver todas tus dudas. Agenda tu visita contactándonos.'
    },
    {
      pregunta: '¿Qué incluye la pensión mensual?',
      respuesta: 'La pensión incluye: clases regulares, materiales educativos básicos, uso de instalaciones, actividades formativas y seguimiento psicopedagógico. Algunos servicios adicionales pueden tener costo extra.'
    },
    {
      pregunta: '¿Hay transporte escolar disponible?',
      respuesta: 'Contamos con servicio de transporte escolar opcional. Consulta las rutas disponibles y tarifas con nuestro equipo de admisión.'
    }
  ];

  selectNivel(nivel: string) {
    this.selectedNivel = this.selectedNivel === nivel ? null : nivel;
  }

  toggleFaq(index: number) {
    this.openFaq = this.openFaq === index ? null : index;
  }
}
