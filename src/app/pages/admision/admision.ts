import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Requisito {
  texto: string;
  soloSecundaria?: boolean;
}

interface Precio {
  nivel: string;
  edad: string;
  pension: string;
  matricula: string;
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

  requisitos: Requisito[] = [
    { texto: 'Ficha de admisión' },
    { texto: 'Copia de DNI del alumno y los padres o apoderados' },
    { texto: 'Partida de nacimiento' },
    { texto: 'Ficha de matrícula del año anterior' },
    { texto: 'Constancia de no adeudo de la IE de procedencia' },
    { texto: 'Certificado de conducta', soloSecundaria: true },
    { texto: 'Recibo de pago' }
  ];

  beneficios: string[] = [
    '10% de descuento en pensión del segundo y tercer hijo',
    '5% de descuento por el pago al contado de todas las pensiones'
  ];

  precios: Precio[] = [
    {
      nivel: 'Inicial',
      edad: '3-5 años',
      pension: '349',
      matricula: '265'
    },
    {
      nivel: 'Primaria',
      edad: '6-11 años',
      pension: '349',
      matricula: '265'
    },
    {
      nivel: 'Secundaria',
      edad: '12-16 años',
      pension: '349',
      matricula: '265'
    }
  ];

  faqs: FAQ[] = [
    {
      pregunta: '¿Cuándo inicia el proceso de admisión?',
      respuesta: 'El proceso de admisión para el año escolar 2026 inicia en el mes de octubre. Te recomendamos contactarnos con anticipación ya que las vacantes son limitadas.'
    },
    {
      pregunta: '¿Qué documentos necesito para la matrícula?',
      respuesta: 'Necesitas: ficha de admisión, copia de DNI del alumno y los padres o apoderados, partida de nacimiento, ficha de matrícula del año anterior, constancia de no adeudo de la IE de procedencia, certificado de conducta (solo secundaria) y recibo de pago.'
    },
    {
      pregunta: '¿Hay algún examen de admisión?',
      respuesta: 'Realizamos una evaluación diagnóstica que nos permite conocer el nivel académico del postulante y adaptar nuestro apoyo educativo. No es un examen eliminatorio, sino una herramienta para brindar mejor atención.'
    },
    {
      pregunta: '¿Ofrecen descuentos?',
      respuesta: 'Sí. Ofrecemos 10% de descuento en pensión para el segundo y tercer hijo, y 5% de descuento por el pago al contado de todas las pensiones.'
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
