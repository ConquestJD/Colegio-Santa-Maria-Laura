/**
 * Datos del colegio que se muestran en varias páginas.
 * Para una nueva campaña de admisión basta con cambiar ADMISION.
 * (El correo también aparece en los datos estructurados de src/index.html.)
 */
export const CONTACTO = {
  emailInfo: 'info@santamarialaura.edu.pe',
  emailAdmision: 'admision@santamarialaura.edu.pe',
  whatsapp: '51983615460',
} as const;

export const ADMISION: { anio: number; cierre: string | null } = {
  anio: 2027,
  /** Fecha de cierre visible en Inicio, p. ej. '15 de marzo de 2027'. Con null no se muestra. */
  cierre: null,
};

export function whatsappUrl(mensaje: string): string {
  return `https://api.whatsapp.com/send?phone=${CONTACTO.whatsapp}&text=${encodeURIComponent(mensaje)}`;
}
