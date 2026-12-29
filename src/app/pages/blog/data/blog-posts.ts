import { Foto, fotoGrande } from '../../../shared/foto';

/**
 * Ficha de cada noticia: única fuente para la lista, el detalle, el prerender y el sitemap.
 * El texto completo está en blog-contents.ts, con el mismo slug.
 *
 * Para añadir una noticia: ficha aquí (la más reciente, primero), texto en blog-contents.ts y,
 * si hay una foto real, sus archivos en public/assets/blog/noticias (ver fotoNoticia).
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
 * que se ve al enviar el enlace por WhatsApp o Facebook). Las de hasta 960 px de ancho no llevan
 * `-960` y, en la noticia, ocupan solo la columna del texto. El pie es para las que no son del día.
 */
function fotoNoticia(nombre: string, ancho: number, alto: number, alt: string, pie?: string): Foto {
  const ruta = `/assets/blog/noticias/${nombre}`;
  const foto = fotoGrande(ruta, ancho, alto, alt);
  const mayores = ancho > 960 ? foto.srcset : `${ruta}.webp ${ancho}w`;
  return { ...foto, srcset: `${ruta}-480.webp 480w, ${mayores}`, pie };
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'talleres-verano-2027',
    slug: 'talleres-verano-2027',
    titulo: 'Talleres de Verano 2027: empiezan el 4 de enero',
    tituloSeo: 'Talleres de Verano 2027 en Abancay',
    subtitulo: 'Arte, cocina, ciencias y deporte para Inicial, Primaria y Secundaria',
    categoria: 'Formación',
    fecha: '2026-12-28',
    foto: fotoNoticia(
      'talleres-verano',
      1567,
      1044,
      'Tres niños de Inicial con trajes típicos y una joven, ante el mural de la «Mini Yunsa Infantil»',
      'Clausura de los Talleres de Verano 2026, en Inicial.',
    ),
    excerpt:
      'Las inscripciones están abiertas. Hay propuestas para los tres niveles, desde arte y cocina hasta matemáticas, robótica y deporte.',
    metaDescripcion:
      'Talleres de Verano 2027 del Colegio Santa María Laura de Abancay para Inicial, Primaria y Secundaria. Empiezan el 4 de enero. Inscripciones abiertas.',
    keywords: ['talleres de verano Abancay', 'vacaciones útiles 2027', 'verano 2027', 'colegio Abancay'],
    tags: ['Talleres de Verano', 'Inscripciones'],
  },
  {
    id: 'canastas-navidad-atumpata',
    slug: 'canastas-navidad-atumpata',
    titulo: 'Canastas de Navidad para los adultos mayores de Atumpata',
    tituloSeo: 'Canastas de Navidad en Atumpata',
    subtitulo: 'Las familias del colegio donaron los víveres y nuestros estudiantes los entregaron',
    categoria: 'Valores',
    fecha: '2026-12-23',
    foto: fotoNoticia(
      'atumpata',
      1552,
      1034,
      'Dos estudiantes agachados junto a una señora mayor de Atumpata, con la canasta que le entregaron',
    ),
    excerpt:
      'Nuestros estudiantes visitaron la comunidad de Atumpata con canastas de víveres donadas por las familias del colegio.',
    metaDescripcion:
      'Estudiantes del Colegio Santa María Laura de Abancay entregaron canastas de víveres a los adultos mayores de la comunidad de Atumpata en la Navidad de 2026.',
    keywords: ['navidad solidaria', 'Atumpata', 'solidaridad', 'colegio Abancay'],
    tags: ['Valores', 'Solidaridad', 'Navidad'],
  },
  {
    id: 'promociones-inicial-primaria-2026',
    slug: 'promociones-inicial-primaria-2026',
    titulo: 'De Inicial a Primaria y de Primaria a Secundaria: nuestras promociones 2026',
    tituloSeo: 'Promociones 2026 de Inicial y Primaria',
    subtitulo: 'Los niños de 5 años y los de 6.° de Primaria cierran una etapa y empiezan otra',
    categoria: 'Eventos',
    fecha: '2026-12-21',
    foto: fotoNoticia(
      'promociones',
      960,
      640,
      'Estudiantes con birrete rojo y casaca de promoción, junto a otros niños, en un patio decorado por Navidad',
    ),
    excerpt:
      'Celebramos el cierre de ciclo de los niños de 5 años, que pasan a Primaria, y de los estudiantes de 6.°, que empiezan Secundaria.',
    metaDescripcion:
      'Ceremonia de cierre de ciclo 2026 en el Colegio Santa María Laura de Abancay: promociones de Inicial (5 años) y de 6.° de Primaria.',
    keywords: ['promoción 2026', 'nivel inicial', 'nivel primaria', 'colegio Abancay'],
    tags: ['Eventos', 'Promociones', 'Fin de año'],
  },
  {
    id: 'aniversario-33-colegio-2026',
    slug: 'aniversario-33-colegio-2026',
    titulo: '33 aniversario del colegio: pasacalle, misa y concurso de danzas',
    tituloSeo: '33 aniversario del colegio',
    subtitulo: 'Estudiantes, familias y docentes celebraron juntos el cumpleaños del colegio',
    categoria: 'Eventos',
    fecha: '2026-11-06',
    foto: fotoNoticia(
      'danzas',
      1600,
      1067,
      'Estudiantes de 1.° de Primaria con ponchos y sombreros rojos en el concurso de danzas',
    ),
    excerpt:
      'Celebramos 33 años con un pasacalle por la ciudad, una misa de acción de gracias y un concurso de danzas de Inicial a Secundaria.',
    metaDescripcion:
      'El Colegio Santa María Laura de Abancay celebró su 33 aniversario con un pasacalle, una misa y el Concurso de Danzas SML, de Inicial a Secundaria.',
    keywords: ['aniversario colegio', 'concurso de danzas', 'pasacalle Abancay', 'colegio Abancay'],
    tags: ['Eventos', 'Aniversario', 'Danzas'],
  },
  {
    id: 'feria-crea-y-emprende-ugel-2026',
    slug: 'feria-crea-y-emprende-ugel-2026',
    titulo: 'Cuatro emprendimientos del colegio en la feria Crea y Emprende',
    tituloSeo: 'Feria Crea y Emprende 2026',
    subtitulo: 'Nuestros estudiantes presentaron sus proyectos en la etapa UGEL',
    categoria: 'Logros',
    fecha: '2026-09-19',
    foto: fotoNoticia(
      'crea-y-emprende',
      960,
      640,
      'Cuatro estudiantes con el uniforme del colegio presentan su proyecto en la feria',
    ),
    excerpt:
      'Dulce Aura, Pulsera QR, Tela Vita y Lufara fueron los proyectos con los que participamos en la etapa UGEL de la feria.',
    metaDescripcion:
      'Estudiantes del Colegio Santa María Laura de Abancay presentaron cuatro emprendimientos en la etapa UGEL de la feria Crea y Emprende 2026.',
    keywords: ['crea y emprende', 'emprendimiento escolar', 'UGEL Abancay', 'colegio Abancay'],
    tags: ['Logros', 'Emprendimiento'],
  },
  {
    id: 'eureka-2026-etapa-ugel',
    slug: 'eureka-2026-etapa-ugel',
    titulo: 'Eureka 2026: cuatro proyectos de ciencia llegan a la etapa UGEL',
    tituloSeo: 'Feria de ciencias Eureka 2026',
    subtitulo:
      'Todos los niveles participaron en la feria del colegio, y los ganadores de Primaria y Secundaria siguieron adelante',
    categoria: 'Logros',
    fecha: '2026-09-16',
    foto: fotoNoticia(
      'eureka',
      1444,
      963,
      'Dos estudiantes con bata blanca presentan su proyecto de tratamiento de aguas residuales',
    ),
    excerpt:
      'Los ganadores de nuestra feria de ciencias expusieron en la etapa UGEL. En Inicial, los más pequeños hicieron plastilina, burbujas y hasta un volcán.',
    metaDescripcion:
      'Feria de Ciencia y Tecnología Eureka 2026 en el Colegio Santa María Laura de Abancay: proyectos ganadores y participación en la etapa UGEL.',
    keywords: ['feria de ciencias', 'eureka 2026', 'ciencia escolar', 'colegio Abancay'],
    tags: ['Logros', 'Ciencia', 'Eureka'],
  },
  {
    id: 'juegos-florales-2026-segundo-lugar',
    slug: 'juegos-florales-2026-segundo-lugar',
    titulo: 'Segundo lugar en ensamble en los Juegos Florales Escolares',
    tituloSeo: 'Juegos Florales Escolares 2026',
    subtitulo: 'Tres estudiantes de Primaria y su asesor consiguieron el reconocimiento en música',
    categoria: 'Logros',
    fecha: '2026-08-27',
    foto: fotoNoticia(
      'juegos-florales',
      960,
      640,
      'Tres estudiantes tocan la guitarra, el violín y el teclado en un escenario',
    ),
    excerpt:
      'Tres estudiantes de Primaria obtuvieron el segundo lugar en la categoría de ensamble de los Juegos Florales Escolares Nacionales.',
    metaDescripcion:
      'Estudiantes de Primaria del Colegio Santa María Laura de Abancay obtuvieron el segundo lugar en ensamble en los Juegos Florales Escolares Nacionales 2026.',
    keywords: ['juegos florales escolares', 'ensamble musical', 'música escolar', 'colegio Abancay'],
    tags: ['Logros', 'Música', 'Primaria'],
  },
  {
    id: 'natacion-etapa-regional-2026',
    slug: 'natacion-etapa-regional-2026',
    titulo: 'Cuatro medallas en natación y pase a la etapa regional',
    tituloSeo: 'Natación: a la etapa regional 2026',
    subtitulo:
      'Un estudiante de 2.° de Secundaria compite en los Juegos Escolares Deportivos y Paradeportivos',
    categoria: 'Logros',
    fecha: '2026-08-26',
    foto: fotoNoticia(
      'natacion',
      960,
      640,
      'Estudiante con la casaca del colegio y varias medallas al cuello, junto a una piscina',
    ),
    excerpt:
      'Un nadador de 2.° de Secundaria ganó una medalla de oro, dos de plata y una de bronce, y se clasificó para la etapa regional.',
    metaDescripcion:
      'Un estudiante del Colegio Santa María Laura de Abancay ganó cuatro medallas en natación y se clasificó para la etapa regional de los juegos escolares 2026.',
    keywords: ['natación escolar', 'juegos escolares deportivos', 'JEDPA 2026', 'colegio Abancay'],
    tags: ['Logros', 'Deporte', 'Natación'],
  },
  {
    id: 'voluntariado-puente-pachachaca',
    slug: 'voluntariado-puente-pachachaca',
    titulo: 'Voluntariado de Secundaria en el puente Pachachaca',
    tituloSeo: 'Voluntariado en el puente Pachachaca',
    subtitulo: 'Los estudiantes celebraron Fiestas Patrias con una jornada de limpieza',
    categoria: 'Valores',
    fecha: '2026-07-27',
    foto: fotoNoticia(
      'puente-pachachaca',
      960,
      640,
      'Grupo de voluntarios con bolsas de basura llenas, delante de los cerros',
    ),
    excerpt:
      'Por Fiestas Patrias, los estudiantes de Secundaria limpiaron el puente Pachachaca. Querer al Perú también es cuidarlo.',
    metaDescripcion:
      'Estudiantes de Secundaria del Colegio Santa María Laura de Abancay limpiaron el puente Pachachaca en un voluntariado por Fiestas Patrias 2026.',
    keywords: ['voluntariado escolar', 'puente Pachachaca', 'medio ambiente', 'colegio Abancay'],
    tags: ['Valores', 'Medio ambiente', 'Fiestas Patrias'],
  },
  {
    id: 'feria-crea-y-saborea-2026',
    slug: 'feria-crea-y-saborea-2026',
    titulo: 'Crea y Saborea: la feria de emprendimientos de nuestros estudiantes',
    tituloSeo: 'Feria Crea y Saborea 2026',
    subtitulo: 'Postres, jabones, arte y presentaciones culturales frente al colegio',
    categoria: 'Eventos',
    fecha: '2026-07-21',
    foto: fotoNoticia(
      'crea-y-saborea',
      1567,
      1044,
      'Tres niños en su puesto de comida de la feria, dos de ellos disfrazados',
    ),
    excerpt:
      'Los estudiantes sacaron sus emprendimientos a la calle el sábado 18 de julio, con comida, artesanía y presentaciones culturales.',
    metaDescripcion:
      'Feria Crea y Saborea 2026 del Colegio Santa María Laura de Abancay: emprendimientos, gastronomía y cultura de la mano de los estudiantes.',
    keywords: ['feria escolar', 'emprendimiento escolar', 'gastronomía peruana', 'colegio Abancay'],
    tags: ['Eventos', 'Emprendimiento', 'Fiestas Patrias'],
  },
  {
    id: 'dia-del-campesino-2026',
    slug: 'dia-del-campesino-2026',
    titulo: 'Día del Campesino: una mesa con los frutos de nuestra tierra',
    tituloSeo: 'Día del Campesino 2026',
    subtitulo:
      'Los estudiantes de 4.° grado y los niños de Inicial rindieron homenaje a quienes trabajan el campo',
    categoria: 'Efemérides',
    fecha: '2026-06-24',
    foto: fotoNoticia(
      'campesino',
      1532,
      1021,
      'Estudiantes alrededor de una mesa con platos andinos, bajo el cartel «Feliz Día del Campesino»',
    ),
    excerpt:
      'Papas, choclo, queso y cuy chactado: así honraron nuestros estudiantes a los campesinos del Perú el 24 de junio.',
    metaDescripcion:
      'Celebración del Día del Campesino 2026 en el Colegio Santa María Laura de Abancay, con platos andinos y la participación de 4.° grado e Inicial.',
    keywords: ['día del campesino', 'gastronomía andina', 'identidad cultural', 'colegio Abancay'],
    tags: ['Efemérides', 'Identidad', 'Gastronomía'],
  },
  {
    id: 'semana-educacion-inicial-2026',
    slug: 'semana-educacion-inicial-2026',
    titulo: 'Una semana para celebrar los 95 años de la Educación Inicial',
    tituloSeo: 'Semana de la Educación Inicial 2026',
    subtitulo:
      'Pintura, cocina, un paseo, polos locos y una gran fiesta para los niños de 2 a 5 años',
    categoria: 'Eventos',
    fecha: '2026-05-26',
    foto: fotoNoticia(
      'semana-inicial',
      1290,
      860,
      'Niños de Inicial con polos decorados y dos adultas ante el cartel de la pasarela de polos locos',
    ),
    excerpt:
      'Del 18 al 25 de mayo, los niños de Inicial pintaron, cocinaron, salieron de paseo y desfilaron con sus polos locos.',
    metaDescripcion:
      'Semana de la Educación Inicial 2026 en el Colegio Santa María Laura de Abancay: pintura, minichef, paseo, pasarela de polos locos y fiesta.',
    keywords: ['educación inicial', 'nivel inicial', 'polos locos', 'colegio Abancay'],
    tags: ['Eventos', 'Inicial'],
  },
  {
    id: 'concurso-matematicas-uni-2026',
    slug: 'concurso-matematicas-uni-2026',
    titulo: 'Tres estudiantes pasan a la segunda ronda del concurso de matemáticas de la UNI',
    tituloSeo: 'Concurso de Matemáticas UNI 2026',
    subtitulo:
      'Se clasificaron para la fase nacional del concurso de la Universidad Nacional de Ingeniería',
    categoria: 'Logros',
    fecha: '2026-05-16',
    foto: fotoNoticia(
      'concurso-uni',
      960,
      640,
      'Cartel del concurso de Matemáticas de la UNI con tres estudiantes del colegio',
    ),
    excerpt:
      'Tres de nuestros estudiantes se clasificaron para la segunda ronda, a nivel nacional, del concurso de la Universidad Nacional de Ingeniería.',
    metaDescripcion:
      'Tres estudiantes del Colegio Santa María Laura de Abancay se clasificaron para la segunda ronda nacional del concurso de matemáticas de la UNI 2026.',
    keywords: ['concurso de matemáticas', 'UNI', 'olimpiada matemática', 'colegio Abancay'],
    tags: ['Logros', 'Matemáticas'],
  },
  {
    id: 'dia-de-la-madre-2026',
    slug: 'dia-de-la-madre-2026',
    titulo: 'Danzas, teatro y violín para celebrar a mamá',
    tituloSeo: 'Día de la Madre 2026',
    subtitulo: 'Estudiantes, padres y docentes prepararon un homenaje para las madres del colegio',
    categoria: 'Eventos',
    fecha: '2026-05-11',
    foto: fotoNoticia(
      'dia-madre',
      1133,
      755,
      'Mamás y niños en el escenario, ellos con trajes de rayas y chullos',
    ),
    excerpt:
      'Los tres niveles subieron al escenario por el Día de la Madre, y los papás y los docentes también prepararon sus números.',
    metaDescripcion:
      'Celebración del Día de la Madre 2026 en el Colegio Santa María Laura de Abancay, con números artísticos de Inicial, Primaria, Secundaria, padres y docentes.',
    keywords: ['día de la madre', 'actuación escolar', 'familia', 'colegio Abancay'],
    tags: ['Eventos', 'Familia'],
  },
  {
    id: 'aniversario-153-apurimac',
    slug: 'aniversario-153-apurimac',
    titulo: 'Las siete provincias de Apurímac, representadas por nuestros estudiantes',
    tituloSeo: '153 aniversario de Apurímac',
    subtitulo: 'Danzas, comida y tradiciones por los 153 años de la región',
    categoria: 'Eventos',
    fecha: '2026-05-04',
    foto: fotoNoticia(
      'aniversario-apurimac',
      960,
      640,
      'Niños con trajes típicos y varios adultos delante de un cartel que dice «Feliz 153 aniversario»',
    ),
    excerpt:
      'Cada grado representó una provincia de la región con sus danzas, sus platos y sus costumbres. También hubo un concurso de reels.',
    metaDescripcion:
      'El Colegio Santa María Laura de Abancay celebró los 153 años de Apurímac con danzas, platos típicos y tradiciones de sus siete provincias.',
    keywords: ['aniversario Apurímac', 'provincias de Apurímac', 'danzas típicas', 'colegio Abancay'],
    tags: ['Eventos', 'Apurímac', 'Identidad'],
  },
  {
    id: 'dia-del-libro-2026',
    slug: 'dia-del-libro-2026',
    titulo: 'Día del Libro: Secundaria les cuenta cuentos a los más pequeños',
    tituloSeo: 'Día del Libro 2026',
    subtitulo: 'Los estudiantes mayores leyeron para los niños de Inicial y Primaria',
    categoria: 'Formación',
    fecha: '2026-04-24',
    foto: fotoNoticia(
      'dia-libro',
      960,
      640,
      'Una estudiante lee en voz alta a un grupo de niños sentados en el suelo del aula',
    ),
    excerpt:
      'Los estudiantes de Secundaria se convirtieron en cuentacuentos por un día para los niños de Inicial y Primaria.',
    metaDescripcion:
      'En el Día del Libro 2026, estudiantes de Secundaria del Colegio Santa María Laura de Abancay contaron cuentos a los niños de Inicial y Primaria.',
    keywords: ['día del libro', 'cuentacuentos', 'fomento de la lectura', 'colegio Abancay'],
    tags: ['Formación', 'Lectura'],
  },
  {
    id: 'juramentacion-policia-escolar-2026',
    slug: 'juramentacion-policia-escolar-2026',
    titulo: '«¡Sí, juro!»: juramentación de la Policía Escolar 2026',
    tituloSeo: 'Policía Escolar 2026: juramentación',
    subtitulo: 'Un grupo de estudiantes asume el compromiso de cuidar el orden y el compañerismo',
    categoria: 'Valores',
    fecha: '2026-04-04',
    foto: fotoNoticia(
      'policia-escolar',
      1600,
      1067,
      'Policías escolares formados en el patio, junto a dos oficiales de la Policía',
    ),
    excerpt:
      'El miércoles 1 de abril, los nuevos policías escolares y brigadistas prometieron dar ejemplo a sus compañeros durante todo el año.',
    metaDescripcion:
      'Ceremonia de juramentación de la Policía Escolar 2026 del Colegio Santa María Laura de Abancay, el miércoles 1 de abril.',
    keywords: ['policía escolar', 'juramentación', 'liderazgo estudiantil', 'colegio Abancay'],
    tags: ['Valores', 'Liderazgo'],
  },
  {
    id: 'dia-mundial-del-agua-2026',
    slug: 'dia-mundial-del-agua-2026',
    titulo: 'Día Mundial del Agua: los niños de Inicial enseñan a cuidarla',
    tituloSeo: 'Día Mundial del Agua 2026',
    subtitulo:
      'Los más pequeños pasaron por todas las aulas de Primaria y Secundaria con su mensaje',
    categoria: 'Valores',
    fecha: '2026-03-23',
    foto: fotoNoticia(
      'dia-agua',
      1600,
      1067,
      'Niños de Inicial con gotas de papel en un salón, junto a una gran gota de agua con cara',
    ),
    excerpt:
      'Los niños de Inicial recorrieron las aulas del colegio para explicar a sus compañeros mayores cómo cuidar el agua.',
    metaDescripcion:
      'Día Mundial del Agua 2026 en el Colegio Santa María Laura de Abancay: los niños de Inicial explicaron a Primaria y Secundaria cómo cuidar el agua.',
    keywords: ['día mundial del agua', 'cuidado del agua', 'medio ambiente', 'colegio Abancay'],
    tags: ['Valores', 'Medio ambiente'],
  },
  {
    id: 'ingresantes-primera-opcion-2026',
    slug: 'ingresantes-primera-opcion-2026',
    titulo: 'Cuatro estudiantes ingresan a la universidad por Primera Opción',
    tituloSeo: 'Ingresantes por Primera Opción 2026',
    subtitulo: 'Dos estudiarán Derecho y dos, Medicina Humana',
    categoria: 'Logros',
    fecha: '2026-02-20',
    foto: fotoNoticia(
      'ingresantes',
      960,
      640,
      'Cartel de Primera Opción 2026 con cuatro estudiantes del colegio en uniforme',
    ),
    excerpt:
      'Cuatro estudiantes del colegio consiguieron su ingreso a la universidad en la modalidad de Primera Opción 2026.',
    metaDescripcion:
      'Cuatro estudiantes del Colegio Santa María Laura de Abancay ingresaron a la universidad por Primera Opción 2026: dos a Derecho y dos a Medicina Humana.',
    keywords: ['ingreso a la universidad', 'primera opción 2026', 'derecho', 'medicina humana', 'colegio Abancay'],
    tags: ['Logros', 'Universidad', 'Secundaria'],
  },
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
    foto: fotoNoticia(
      'tarapaca',
      960,
      640,
      'Estudiantes en formación ante el escudo y el estandarte del colegio',
      'Juramentación de la Policía Escolar 2026, en el colegio.',
    ),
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
    foto: fotoNoticia(
      'angamos',
      714,
      476,
      'Estudiantes de la escolta con la bandera del Perú',
      'Desfile del colegio por la Plaza de Armas de Abancay.',
    ),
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
