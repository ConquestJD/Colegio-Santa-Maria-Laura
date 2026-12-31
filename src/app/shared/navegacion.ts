/** Páginas del menú. Las usan el menú de escritorio, el del móvil y el pie. */
export type GrupoMenuClave = 'institucion' | 'niveles' | 'servicios';

export interface EnlaceMenu {
  texto: string;
  detalle: string;
  ruta: string;
  /** Nombre del archivo en /assets/menu. */
  foto?: string;
}

export interface GrupoMenu {
  clave: GrupoMenuClave;
  texto: string;
  /** Presentación del submenú de escritorio. */
  titular: string;
  resumen: string;
  /** Foto del submenú. Sin ella, cada enlace lleva la suya. */
  foto?: string;
  enlaces: readonly EnlaceMenu[];
}

export const MENU: readonly GrupoMenu[] = [
  {
    clave: 'institucion',
    texto: 'Institución',
    titular: 'Un colegio de Abancay desde 1993',
    resumen: 'Promovido por la Asociación Civil Laura de Santa Catalina.',
    foto: 'institucion',
    enlaces: [
      { texto: 'Historia', detalle: 'Origen y trayectoria', ruta: '/historia' },
      { texto: 'Nuestra Institución', detalle: 'Identidad y organización', ruta: '/nuestra-institucion' },
      { texto: 'Nuestras Metas', detalle: 'Misión, visión y objetivos', ruta: '/nuestras-metas' },
      { texto: 'Elementos Institucionales', detalle: 'Símbolos y principios', ruta: '/elementos-institucionales' },
      { texto: 'Infraestructura', detalle: 'Espacios del colegio', ruta: '/infraestructura' },
    ],
  },
  {
    clave: 'niveles',
    texto: 'Niveles',
    titular: 'De los 3 a los 16 años en un mismo colegio',
    resumen: 'Los tres niveles tienen reconocimiento oficial.',
    enlaces: [
      { texto: 'Inicial', detalle: '3 a 5 años', ruta: '/niveles/inicial', foto: 'aula-inicial' },
      { texto: 'Primaria', detalle: '6 a 11 años', ruta: '/niveles/primaria', foto: 'aula-primaria' },
      { texto: 'Secundaria', detalle: '12 a 16 años', ruta: '/niveles/secundaria', foto: 'aula-secundaria' },
    ],
  },
  {
    clave: 'servicios',
    texto: 'Servicios',
    titular: 'Formación y apoyo para cada alumno',
    resumen: 'Programas formativos, apoyo psicopedagógico, biblioteca y comedor.',
    foto: 'aula-servicios',
    enlaces: [
      { texto: 'Educación Formativa', detalle: 'Propuesta pedagógica integral', ruta: '/educacion-formativa' },
      { texto: 'Educación Diferenciada', detalle: 'Atención personalizada', ruta: '/educacion-diferenciada' },
      { texto: 'Formación de Familia', detalle: 'Escuela de padres', ruta: '/formacion-de-familia' },
      { texto: 'Formación de Valores', detalle: 'Identidad y vida cristiana', ruta: '/formacion-de-valores' },
      { texto: 'Biblioteca', detalle: 'Estudio y lectura', ruta: '/biblioteca' },
      { texto: 'Comedor', detalle: 'Alimentación balanceada', ruta: '/comedor' },
      { texto: 'Psicopedagógica', detalle: 'Apoyo emocional y cognitivo', ruta: '/psicopedagogica' },
    ],
  },
];
