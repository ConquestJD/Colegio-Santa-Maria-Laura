/**
 * Datos del colegio que se muestran en varias páginas.
 * Para una nueva campaña de admisión basta con cambiar ADMISION.
 * (El correo y el horario también están en los datos estructurados de src/index.html.)
 */
export const CONTACTO = {
  emailInfo: 'info@santamarialaura.edu.pe',
  emailAdmision: 'admision@santamarialaura.edu.pe',
  whatsapp: '51983615460',
  telefono: '+51 983 615 460',
  direccion: 'Av. 28 de Abril N° 126, Abancay',
  referencia: 'A media cuadra del Coliseo Pueblo Libre',
  horarioSemana: 'Lunes a viernes, de 8:00 a 14:00 y de 16:00 a 18:00',
  horarioSabado: 'Sábados, de 9:00 a 13:00, con cita previa',
  facebook: 'https://www.facebook.com/santamarialaura.edu.pe',
} as const;

export const ADMISION: {
  anio: number;
  cierre: string | null;
  pension: number;
  matricula: number;
  pensionesAlAnio: number;
  descuentoHermanos: number;
  descuentoContado: number;
} = {
  anio: 2027,
  /** Fecha de cierre visible en Inicio y en Admisión, p. ej. '15 de marzo de 2027'. Con null no se muestra. */
  cierre: null,
  /** Montos en soles, iguales en los tres niveles. Los totales de la página se calculan solos. */
  pension: 349,
  matricula: 265,
  pensionesAlAnio: 10,
  /** Descuentos sobre la pensión, en porcentaje. */
  descuentoHermanos: 10,
  descuentoContado: 5,
};

/**
 * Estadísticas de visitas con Google Analytics. Con ga4 en null no se carga nada ni se
 * pregunta al visitante. Para activarlas, poner aquí el ID de medición, p. ej. 'G-XXXXXXXXXX'.
 */
export const ESTADISTICAS: { ga4: string | null } = {
  ga4: null,
};

export function whatsappUrl(mensaje: string): string {
  return `https://api.whatsapp.com/send?phone=${CONTACTO.whatsapp}&text=${encodeURIComponent(mensaje)}`;
}

export const INFORMES_URL = whatsappUrl(
  'Hola Colegio Santa María Laura, quiero más información sobre el colegio.'
);

export const VISITA_URL = whatsappUrl(
  'Hola Colegio Santa María Laura, quiero agendar una visita para conocer el colegio.'
);
