/** Foto de una cabecera o de un cierre de página. */
export interface Foto {
  src: string;
  /** Versiones para pantallas pequeñas, en formato srcset. */
  srcset?: string;
  alt: string;
  ancho: number;
  alto: number;
  /** Punto de la foto que no debe recortarse (object-position). */
  encuadre?: string;
  /** Aclaración visible bajo la foto. */
  pie?: string;
}

/**
 * Foto grande con una versión de 960 px para pantallas pequeñas.
 * Los archivos se llaman `ruta.webp` y `ruta-960.webp`.
 */
export function fotoGrande(ruta: string, ancho: number, alto: number, alt: string, encuadre?: string): Foto {
  return {
    src: `${ruta}.webp`,
    srcset: `${ruta}-960.webp 960w, ${ruta}.webp ${ancho}w`,
    alt,
    ancho,
    alto,
    encuadre,
  };
}
