import { Foto, fotoGrande } from '../../../shared/foto';

/**
 * Ficha de cada noticia: única fuente para la lista, el detalle, el prerender y el sitemap.
 * El texto completo está en blog-contents.ts, con el mismo slug.
 *
 * Para añadir una noticia: ficha aquí (la más reciente, primero), texto en blog-contents.ts y,
 * si hay una foto real, sus cuatro archivos en public/assets/blog/noticias (ver fotoNoticia).
 */
export interface BlogPost {
  id: string;
  slug: string;
  titulo: string;
  /** Título corto para Google (máx. 40 caracteres; se le añade " | Santa María Laura"). */
  tituloSeo: string;
  subtitulo?: string;
  categoria: string;
  /** Fecha de publicación, en formato AAAA-MM-DD. */
  fecha: string;
  /** Sin foto, la noticia se muestra solo con texto. */
  foto?: Foto;
  excerpt: string;
  autor?: string;
  metaDescripcion?: string;
  keywords?: string[];
  tags?: string[];
}

/**
 * Foto de una noticia, en proporción 3:2. Archivos en public/assets/blog/noticias:
 * `nombre.webp`, `nombre-960.webp`, `nombre-480.webp` y `nombre-compartir.jpg` (1200×630, la
 * que se ve al enviar el enlace por WhatsApp o Facebook). El pie es para las que no son del día.
 */
function fotoNoticia(nombre: string, ancho: number, alto: number, alt: string, pie?: string): Foto {
  const ruta = `/assets/blog/noticias/${nombre}`;
  const foto = fotoGrande(ruta, ancho, alto, alt);
  return { ...foto, srcset: `${ruta}-480.webp 480w, ${foto.srcset}`, pie };
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'dia-internacional-educacion',
    slug: 'dia-internacional-educacion-24-enero',
    titulo: 'Día Internacional de la Educación',
    tituloSeo: 'Día Internacional de la Educación',
    subtitulo: 'Reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa',
    categoria: 'Efemérides',
    fecha: '2026-01-24',
    foto: fotoNoticia(
      'educacion',
      1405,
      937,
      'Una estudiante expone ante sus compañeros junto a los trabajos de la clase',
      'Exposición de Secundaria en el Día del Logro.',
    ),
    excerpt:
      'El Colegio Santa María Laura se une a la celebración mundial del Día Internacional de la Educación, reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa.',
    autor: 'Dirección Académica',
    metaDescripcion:
      'Celebración del Día Internacional de la Educación en el Colegio Santa María Laura de Abancay. Compromiso con educación de calidad, inclusiva y equitativa para todos los estudiantes.',
    keywords: ['día internacional educación', 'educación calidad', 'colegio Abancay', 'educación inclusiva'],
    tags: ['Educación', 'Efemérides', 'Calidad Educativa'],
  },
  {
    id: 'campana-navidad-laureana-solidaria',
    slug: 'campana-navidad-laureana-solidaria',
    titulo: 'Campaña Navidad Laureana Solidaria: compartiendo alegría y esperanza',
    tituloSeo: 'Navidad Laureana Solidaria 2025',
    subtitulo: 'Nuestra comunidad educativa se unió para llevar alegría y apoyo a familias necesitadas',
    categoria: 'Valores',
    fecha: '2025-12-20',
    foto: fotoNoticia(
      'campana',
      1500,
      1000,
      'Estudiantes de Secundaria en las gradas del Hogar Virgen del Rosario, con los regalos de la campaña',
    ),
    excerpt:
      'Nuestra comunidad educativa se unió en la Campaña Navidad Laureana Solidaria, llevando alegría, esperanza y apoyo a familias necesitadas de nuestra comunidad.',
    autor: 'Área de Formación',
    metaDescripcion:
      'Campaña Navidad Laureana Solidaria del Colegio Santa María Laura. Iniciativa solidaria que lleva alegría y apoyo a familias necesitadas de Abancay durante la Navidad.',
    keywords: ['navidad solidaria', 'valores', 'solidaridad', 'colegio Abancay', 'ayuda social'],
    tags: ['Valores', 'Solidaridad', 'Navidad'],
  },
  {
    id: 'segundo-dia-logro',
    slug: 'segundo-dia-logro-colegio-santa-maria-laura',
    titulo: 'Segundo Día del Logro: celebrando los aprendizajes de nuestros estudiantes',
    tituloSeo: '2° Día del Logro 2025',
    subtitulo:
      'Una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias',
    categoria: 'Eventos',
    fecha: '2025-12-15',
    foto: fotoNoticia(
      'logro',
      1500,
      1000,
      'Estudiantes reunidos alrededor de la mesa donde se exponen los trabajos del Día del Logro',
    ),
    excerpt:
      'El Segundo Día del Logro fue una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias desarrolladas durante el año escolar.',
    autor: 'Dirección Académica',
    metaDescripcion:
      'Segundo Día del Logro en el Colegio Santa María Laura. Celebración de aprendizajes, proyectos y competencias desarrolladas por nuestros estudiantes durante el año escolar.',
    keywords: ['día del logro', 'aprendizajes', 'proyectos estudiantiles', 'colegio Abancay'],
    tags: ['Eventos', 'Aprendizajes', 'Proyectos'],
  },
  {
    id: 'conmemoracion-batalla-ayacucho',
    slug: 'conmemoracion-batalla-ayacucho',
    titulo: 'Conmemoración de la Batalla de Ayacucho: honrando nuestra historia',
    tituloSeo: 'Batalla de Ayacucho: 9 de diciembre',
    subtitulo: 'Reflexionando sobre el valor, la libertad y la identidad nacional',
    categoria: 'Efemérides',
    fecha: '2025-12-09',
    foto: fotoNoticia(
      'ayacucho',
      1180,
      787,
      'Niños y una profesora con la mano en el pecho durante la formación',
      'Formación en el patio del colegio.',
    ),
    excerpt:
      'Conmemoramos la Batalla de Ayacucho, fecha histórica que marcó la independencia de América. Nuestros estudiantes reflexionaron sobre el valor, la libertad y la identidad nacional.',
    autor: 'Área de Ciencias Sociales',
    metaDescripcion:
      'Conmemoración de la Batalla de Ayacucho en el Colegio Santa María Laura. Reflexión sobre la historia, la independencia y los valores patrios en nuestros estudiantes.',
    keywords: ['batalla ayacucho', 'independencia', 'historia perú', 'efemérides', 'colegio Abancay'],
    tags: ['Efemérides', 'Historia', 'Patria'],
  },
  {
    id: 'dia-inmaculada-concepcion',
    slug: 'dia-inmaculada-concepcion',
    titulo: 'Día de la Inmaculada Concepción: celebrando nuestra fe',
    tituloSeo: 'Día de la Inmaculada Concepción',
    subtitulo: 'Una fecha especial que nos invita a reflexionar sobre los valores cristianos',
    categoria: 'Religioso',
    fecha: '2025-12-08',
    foto: fotoNoticia(
      'azucenas',
      1500,
      1000,
      'Azucenas blancas en un jarrón junto a una ventana',
      'Imagen referencial.',
    ),
    excerpt:
      'Celebramos el Día de la Inmaculada Concepción, una fecha especial que nos invita a reflexionar sobre los valores cristianos y la fe que guía nuestra institución.',
    autor: 'Área de Formación Religiosa',
    metaDescripcion:
      'Celebración del Día de la Inmaculada Concepción en el Colegio Santa María Laura. Reflexión sobre valores cristianos y la fe que caracteriza nuestra institución educativa.',
    keywords: ['inmaculada concepción', 'valores cristianos', 'fe', 'colegio católico Abancay'],
    tags: ['Religioso', 'Valores', 'Fe'],
  },
  {
    id: 'batalla-tarapaca',
    slug: 'batalla-tarapaca',
    titulo: 'Batalla de Tarapacá: recordando el heroísmo peruano',
    tituloSeo: 'Batalla de Tarapacá: 27 de noviembre',
    subtitulo: 'Una oportunidad para fortalecer el amor patrio y la identidad nacional',
    categoria: 'Efemérides',
    fecha: '2025-11-27',
    excerpt:
      'Conmemoramos la Batalla de Tarapacá, recordando el heroísmo y valentía de nuestros héroes peruanos. Una oportunidad para fortalecer el amor patrio y la identidad nacional.',
    autor: 'Área de Ciencias Sociales',
    metaDescripcion:
      'Conmemoración de la Batalla de Tarapacá en el Colegio Santa María Laura. Reflexión sobre el heroísmo peruano y el fortalecimiento de la identidad nacional.',
    keywords: ['batalla tarapacá', 'heroísmo peruano', 'historia perú', 'efemérides', 'colegio Abancay'],
    tags: ['Efemérides', 'Historia', 'Patria'],
  },
  {
    id: 'dia-derechos-nino',
    slug: 'dia-derechos-nino',
    titulo: 'Día de los Derechos del Niño: protegiendo y promoviendo los derechos de la infancia',
    tituloSeo: 'Día de los Derechos del Niño',
    subtitulo: 'Promoviendo la conciencia sobre los derechos fundamentales de la infancia',
    categoria: 'Efemérides',
    fecha: '2025-11-20',
    foto: fotoNoticia(
      'nino',
      1085,
      723,
      'Niños corren por un campo de césped en una salida del colegio',
      'Celebración del Día del Niño.',
    ),
    excerpt:
      'Celebramos el Día de los Derechos del Niño, promoviendo la conciencia sobre los derechos fundamentales de la infancia y la importancia de proteger y respetar a todos los niños.',
    autor: 'Área de Formación',
    metaDescripcion:
      'Celebración del Día de los Derechos del Niño en el Colegio Santa María Laura. Promoción de los derechos fundamentales de la infancia y protección de los niños.',
    keywords: ['derechos del niño', 'infancia', 'protección infantil', 'colegio Abancay', 'derechos humanos'],
    tags: ['Efemérides', 'Derechos', 'Infancia'],
  },
  {
    id: 'dia-educacion-primaria',
    slug: 'dia-educacion-primaria',
    titulo: 'Día de la Educación Primaria: reconociendo la base de la formación',
    tituloSeo: 'Día de la Educación Primaria',
    subtitulo: 'Celebrando la importancia fundamental de la educación primaria',
    categoria: 'Efemérides',
    fecha: '2025-11-17',
    foto: fotoNoticia(
      'primaria',
      1500,
      1000,
      'Estudiantes de Primaria con pañoletas lilas en el escenario del Día de la Educación Primaria',
    ),
    excerpt:
      'Celebramos el Día de la Educación Primaria, reconociendo la importancia fundamental de esta etapa como base sólida para el desarrollo integral de nuestros estudiantes.',
    autor: 'Nivel Primaria',
    metaDescripcion:
      'Celebración del Día de la Educación Primaria en el Colegio Santa María Laura. Reconocimiento de la importancia de la educación primaria como base del desarrollo integral.',
    keywords: ['educación primaria', 'nivel primaria', 'formación integral', 'colegio Abancay'],
    tags: ['Efemérides', 'Educación Primaria', 'Formación'],
  },
  {
    id: 'dia-internacional-violencia-acoso-escolar',
    slug: 'dia-internacional-violencia-acoso-escolar',
    titulo: 'Día Internacional contra la Violencia y el Acoso Escolar',
    tituloSeo: 'Día contra el Acoso Escolar',
    subtitulo: 'Reafirmando nuestro compromiso de crear espacios educativos libres de violencia y acoso',
    categoria: 'Efemérides',
    fecha: '2025-11-05',
    foto: fotoNoticia(
      'convivencia',
      1500,
      1000,
      'Dos compañeros de clase abrazados y sonrientes',
      'Dos compañeros en el Día Mundial de la Salud Mental.',
    ),
    excerpt:
      'Reafirmamos nuestro compromiso de crear ambientes seguros, respetuosos e inclusivos para todos nuestros estudiantes, libres de violencia y acoso escolar.',
    autor: 'Área de Convivencia Escolar',
    metaDescripcion:
      'Día Internacional contra la Violencia y el Acoso Escolar en el Colegio Santa María Laura. Compromiso con ambientes seguros, respetuosos e inclusivos para todos los estudiantes.',
    keywords: ['violencia escolar', 'acoso escolar', 'convivencia escolar', 'ambiente seguro', 'colegio Abancay'],
    tags: ['Efemérides', 'Convivencia', 'Seguridad'],
  },
  {
    id: 'aniversario-151-abancay',
    slug: 'aniversario-151-abancay',
    titulo: 'Feliz 151 aniversario, querida ciudad de Abancay',
    tituloSeo: '151° aniversario de Abancay',
    subtitulo: 'Celebrando con orgullo la historia, cultura y tradiciones de nuestra ciudad',
    categoria: 'Efemérides',
    fecha: '2025-11-03',
    foto: fotoNoticia(
      'abancay',
      1147,
      765,
      'Escolta del colegio con la bandera del Perú en una calle de Abancay',
      'Desfile del colegio por la Plaza de Armas de Abancay.',
    ),
    excerpt:
      'Celebramos con orgullo el 151° aniversario de nuestra querida ciudad de Abancay. Actividades que honran la historia y cultura de nuestra ciudad.',
    autor: 'Dirección',
    metaDescripcion:
      'Celebración del 151 aniversario de Abancay en el Colegio Santa María Laura. Actividades que honran la historia y cultura de nuestra querida ciudad.',
    keywords: ['aniversario Abancay', 'ciudad Abancay', 'historia Abancay', 'cultura Apurímac', 'colegio Abancay'],
    tags: ['Efemérides', 'Abancay', 'Cultura'],
  },
  {
    id: 'dia-todos-santos',
    slug: 'dia-todos-santos',
    titulo: 'Día de Todos los Santos: recordando a nuestros seres queridos',
    tituloSeo: 'Día de Todos los Santos',
    subtitulo: 'Una fecha para honrar la memoria y reflexionar sobre los valores que nos legaron',
    categoria: 'Religioso',
    fecha: '2025-11-01',
    foto: fotoNoticia(
      'velas',
      1500,
      1000,
      'Velas encendidas junto a un ramo de crisantemos',
      'Imagen referencial.',
    ),
    excerpt:
      'Recordamos y honramos a nuestros seres queridos que han partido, reflexionando sobre la vida, la memoria y los valores que nos legaron.',
    autor: 'Área de Formación Religiosa',
    metaDescripcion:
      'Celebración del Día de Todos los Santos en el Colegio Santa María Laura. Reflexión sobre la vida, la memoria y los valores que nos legaron nuestros seres queridos.',
    keywords: ['día todos los santos', 'tradición', 'valores', 'colegio católico Abancay'],
    tags: ['Religioso', 'Tradición', 'Valores'],
  },
  {
    id: 'importancia-comer-familia',
    slug: 'importancia-comer-familia',
    titulo: 'La importancia de comer en familia: fortaleciendo vínculos y valores',
    tituloSeo: 'La importancia de comer en familia',
    subtitulo: 'Reflexionando sobre el valor de compartir las comidas familiares',
    categoria: 'Formación',
    fecha: '2025-10-28',
    foto: fotoNoticia(
      'mesa-familiar',
      1500,
      1000,
      'Mesa de madera servida para el almuerzo, con sopa, papas, choclo y pan',
      'Imagen referencial.',
    ),
    excerpt:
      'Reflexionamos sobre la importancia de compartir las comidas en familia, un momento que fortalece vínculos afectivos, transmite valores y crea recuerdos duraderos.',
    autor: 'Orientación Familiar',
    metaDescripcion:
      'La importancia de comer en familia según el Colegio Santa María Laura. Cómo las comidas familiares fortalecen vínculos, transmiten valores y crean recuerdos duraderos.',
    keywords: ['comer en familia', 'valores familiares', 'vínculos familiares', 'formación familiar', 'colegio Abancay'],
    tags: ['Formación', 'Familia', 'Valores'],
  },
  {
    id: 'serenata-laureana',
    slug: 'serenata-laureana',
    titulo: 'Serenata Laureana: una noche de música, arte y tradición',
    tituloSeo: 'Serenata Laureana 2025',
    subtitulo: 'Celebrando el talento artístico de nuestros estudiantes en una noche especial',
    categoria: 'Eventos',
    fecha: '2025-10-25',
    foto: fotoNoticia(
      'serenata',
      1500,
      1000,
      'Grupo de baile con trajes típicos de colores en el escenario de la serenata',
    ),
    excerpt:
      'La Serenata Laureana fue una noche llena de música, arte y tradición. Nuestros estudiantes demostraron su talento en una celebración que unió a toda la comunidad.',
    autor: 'Área de Cultura',
    metaDescripcion:
      'Serenata Laureana del Colegio Santa María Laura. Noche especial de música, arte y tradición donde nuestros estudiantes demuestran su talento artístico.',
    keywords: ['serenata', 'música', 'arte', 'tradición', 'eventos culturales', 'colegio Abancay'],
    tags: ['Eventos', 'Arte', 'Cultura'],
  },
  {
    id: 'aniversario-32-colegio',
    slug: 'aniversario-32-colegio-21-octubre-2025',
    titulo: 'Feliz aniversario, querido colegio: 32 años',
    tituloSeo: '32° aniversario del colegio',
    subtitulo: 'Celebrando tres décadas de excelencia educativa y formación integral',
    categoria: 'Efemérides',
    fecha: '2025-10-21',
    foto: fotoNoticia(
      'aniversario',
      1500,
      1000,
      'Danza típica en el patio del colegio, lleno de familias',
      'Serenata por el 32 aniversario, en el patio del colegio.',
    ),
    excerpt:
      'Celebramos con gran alegría el 32° aniversario de nuestro querido Colegio Santa María Laura. Tres décadas formando estudiantes íntegros, responsables y comprometidos.',
    autor: 'Dirección',
    metaDescripcion:
      'Celebración del 32 aniversario del Colegio Santa María Laura de Abancay. Tres décadas formando estudiantes íntegros, responsables y comprometidos con la excelencia.',
    keywords: ['aniversario colegio', '32 años', 'colegio Santa María Laura', 'Abancay', 'historia institucional'],
    tags: ['Efemérides', 'Aniversario', 'Historia'],
  },
  {
    id: 'dia-mundial-salud-mental',
    slug: 'dia-mundial-salud-mental',
    titulo: 'Día Mundial de la Salud Mental: cuidando el bienestar integral',
    tituloSeo: 'Día Mundial de la Salud Mental',
    subtitulo: 'Promoviendo el bienestar emocional y psicológico de nuestros estudiantes',
    categoria: 'Efemérides',
    fecha: '2025-10-10',
    foto: fotoNoticia(
      'salud',
      1500,
      1000,
      'Cinco estudiantes sonríen dentro de un marco de flores con la frase Vive feliz',
    ),
    excerpt:
      'Reflexionamos sobre la importancia del bienestar emocional y psicológico de nuestros estudiantes, promoviendo espacios de apoyo y acompañamiento.',
    autor: 'Área Psicopedagógica',
    metaDescripcion:
      'Día Mundial de la Salud Mental en el Colegio Santa María Laura. Promoción del bienestar emocional y psicológico de nuestros estudiantes.',
    keywords: ['salud mental', 'bienestar emocional', 'psicopedagogía', 'colegio Abancay', 'apoyo estudiantil'],
    tags: ['Efemérides', 'Salud Mental', 'Bienestar'],
  },
  {
    id: 'conmemoracion-combate-angamos',
    slug: 'conmemoracion-combate-angamos',
    titulo: 'Conmemoración del Combate de Angamos: honrando a nuestros héroes navales',
    tituloSeo: 'Combate de Angamos: 8 de octubre',
    subtitulo: 'Recordando el heroísmo del Almirante Miguel Grau y la Marina de Guerra del Perú',
    categoria: 'Efemérides',
    fecha: '2025-10-08',
    excerpt:
      'Conmemoramos el Combate de Angamos, recordando el heroísmo del Almirante Miguel Grau y todos los héroes navales peruanos que defendieron nuestra patria con honor.',
    autor: 'Área de Ciencias Sociales',
    metaDescripcion:
      'Conmemoración del Combate de Angamos en el Colegio Santa María Laura. Homenaje al Almirante Miguel Grau y los héroes navales peruanos.',
    keywords: ['combate angamos', 'Miguel Grau', 'héroes navales', 'historia perú', 'efemérides', 'colegio Abancay'],
    tags: ['Efemérides', 'Historia', 'Patria'],
  },
];

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/** '2026-01-24' → '24 de enero de 2026' */
export function fechaLarga(fecha: string): string {
  const [anio, mes, dia] = fecha.split('-').map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${anio}`;
}

/** Imagen que acompaña al enlace cuando se comparte la noticia. */
export function imagenParaCompartir(post: BlogPost): string | undefined {
  return post.foto?.src.replace('.webp', '-compartir.jpg');
}

export function findBlogPost(slugOrId: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slugOrId || post.id === slugOrId);
}
