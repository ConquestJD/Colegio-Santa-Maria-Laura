import { Foto } from '../../../shared/foto';

/** Texto completo y galería de cada noticia, por slug. Solo se descarga al abrir una noticia. */
export interface BlogContent {
  contenido: string;
  galeria?: Foto[];
  /** Título de la galería, cuando las fotos no son de la actividad que se cuenta. */
  galeriaTitulo?: string;
}

export const BLOG_CONTENTS: Readonly<Record<string, BlogContent>> = {
  'talleres-verano-2027': {
    contenido: `
    <p>Los <strong>Talleres de Verano 2027</strong> empiezan el <strong>4 de enero</strong> y las inscripciones ya están abiertas. Cada nivel tiene sus propios talleres, y también hay deporte.</p>

    <h2>Inicial</h2>
    <ul>
      <li>Arte y creatividad</li>
      <li>Exploración sensorial</li>
      <li>Cuentacuentos</li>
      <li>Pequeños chefs</li>
      <li>Manitos creativas</li>
      <li>Cuerpo en movimiento</li>
    </ul>

    <h2>Primaria</h2>
    <ul>
      <li>Matemáticas y razonamiento matemático</li>
      <li>Comunicación y razonamiento verbal</li>
      <li>Aprestamiento para 1.er grado</li>
      <li>Exploración y experimentos</li>
      <li>Creatividad: dibujo y pintura</li>
      <li>Minichef</li>
      <li>Oratoria</li>
      <li>Robótica</li>
    </ul>

    <h2>Secundaria</h2>
    <ul>
      <li>Álgebra, aritmética, geometría y trigonometría</li>
      <li>Razonamiento matemático</li>
      <li>Comunicación y razonamiento verbal</li>
      <li>Física y química</li>
      <li>Buffet juvenil</li>
      <li>Robótica</li>
    </ul>

    <h2>Deportes</h2>
    <p>Vóleibol y básquetbol.</p>

    <h2>Inscripciones</h2>
    <p>Para informes y matrículas, llama o escribe al <strong>983 615 460</strong>, o acércate al colegio, en Jr. 28 de Abril N.° 126, Abancay.</p>
    `,
    galeriaTitulo: 'Así cerramos los talleres de 2026',
    galeria: [
      {
        src: '/assets/blog/noticias/talleres-verano-pareja.webp',
        ancho: 1404,
        alto: 936,
        alt: 'Una niña con blusa blanca y falda rosada y un niño con poncho, los dos con sombrero',
      },
      {
        src: '/assets/blog/noticias/talleres-verano-yunsa.webp',
        ancho: 1489,
        alto: 993,
        alt: 'Una niña juega junto al árbol de la yunsa, adornado con cintas y globos',
      },
    ],
  },
  'canastas-navidad-atumpata': {
    contenido: `
    <p>Esta Navidad, el colegio estuvo en la comunidad de <strong>Atumpata</strong> con canastas llenas de víveres para sus adultos mayores.</p>

    <h2>Una entrega hecha entre todos</h2>
    <p>Las canastas salieron de las donaciones de los padres de familia y de toda la comunidad educativa. Nuestros estudiantes las cargaron, las llevaron hasta las casas y las entregaron en persona.</p>

    <h2>Lo que queremos enseñar</h2>
    <p>Enseñar también es formar personas solidarias. Un gesto pequeño, cuando nace del corazón, puede ser una gran alegría para quien lo recibe.</p>

    <p>Gracias a cada familia que hizo posible esta visita.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/atumpata-camioneta.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Canastas envueltas para regalo en la tolva de una camioneta',
      },
      {
        src: '/assets/blog/noticias/atumpata-visita.webp',
        ancho: 1241,
        alto: 922,
        alt: 'Tres jóvenes con el uniforme del colegio junto a una señora mayor de Atumpata',
        encuadre: '50% 0%',
      },
      {
        src: '/assets/blog/noticias/atumpata-entrega.webp',
        ancho: 930,
        alto: 942,
        alt: 'Un estudiante entrega una canasta a una señora con sombrero',
        encuadre: '50% 0%',
      },
    ],
  },
  'promociones-inicial-primaria-2026': {
    contenido: `
    <p>Dos grupos de estudiantes cerraron una etapa en el colegio. Los niños de <strong>5 años</strong> se despidieron de Inicial y pasarán a 1.° de Primaria, y los de <strong>6.° de Primaria</strong> entregaron la posta para empezar 1.° de Secundaria.</p>

    <h2>Medallas, abrazos y un «hasta pronto»</h2>
    <p>Parece que fue ayer cuando los más pequeños llegaban por primera vez al aula, con mochilas casi más grandes que ellos y sin querer soltar la mano de mamá o papá. En este tiempo hicieron sus primeros amigos, aprendieron a compartir y ganaron confianza en cada paso.</p>

    <h2>Gracias</h2>
    <p>Gracias a las docentes de Inicial por su entrega y su ternura, y a cada familia por caminar junto a nosotros. A los dos grupos, mucho éxito en el nivel que empieza.</p>
    `,
  },
  'aniversario-33-colegio-2026': {
    contenido: `
    <p>El colegio cumplió <strong>33 años</strong> y lo celebró con toda su comunidad: con un pasacalle, una misa y un concurso de danzas.</p>

    <h2>Pasacalle por la ciudad</h2>
    <p>La celebración empezó en octubre con un pasacalle nocturno por las principales calles de Abancay. Los estudiantes caminaron acompañados por sus padres y sus docentes, tras concentrarse en el parque Micaela Bastidas.</p>

    <h2>Misa de aniversario</h2>
    <p>Estudiantes, docentes y padres de familia se reunieron también en la santa misa, para dar gracias por estos 33 años de historia.</p>

    <h2>Concurso de Danzas SML</h2>
    <p>Todo el colegio salió a bailar. Participaron desde los niños de 3 años de Inicial hasta los estudiantes de Secundaria, y los docentes presentaron su propia danza. Hubo color, música y trajes de nuestras tradiciones.</p>

    <p>Gracias a todos los que nos acompañan año tras año.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/danzas-inicial.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Niños de 3 años de Inicial con trajes de colores, después de su danza',
        encuadre: '50% 100%',
      },
      {
        src: '/assets/blog/noticias/danzas-secundaria.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Estudiantes de 2.° de Secundaria con trajes de rayas y sombreros con plumas',
      },
      {
        src: '/assets/blog/noticias/danzas-docentes.webp',
        ancho: 1500,
        alto: 990,
        alt: 'Los docentes del colegio con faldas de vuelo, trajes blancos y sombreros',
        encuadre: '50% 100%',
      },
    ],
  },
  'feria-crea-y-emprende-ugel-2026': {
    contenido: `
    <p>Un grupo de estudiantes representó al colegio en la <strong>etapa UGEL</strong> de la feria <strong>Crea y Emprende</strong>.</p>

    <h2>Los cuatro proyectos</h2>
    <ul>
      <li>Dulce Aura</li>
      <li>Pulsera QR</li>
      <li>Tela Vita</li>
      <li>Lufara: jabones y esponjas naturales</li>
    </ul>

    <p>Felicitamos a los cuatro equipos por su esfuerzo y su dedicación.</p>
    `,
  },
  'eureka-2026-etapa-ugel': {
    contenido: `
    <p>Cuatro proyectos de Primaria y Secundaria representaron al colegio en la <strong>etapa UGEL</strong> del concurso <strong>Eureka 2026</strong>, después de ganar nuestra Feria de Ciencia y Tecnología.</p>

    <h2>Los proyectos clasificados</h2>
    <ul>
      <li><strong>1.° de Primaria:</strong> Mermeladas de frutos rojos</li>
      <li><strong>3.° de Primaria:</strong> Gomitas de moringa</li>
      <li><strong>6.° de Primaria:</strong> Planta de tratamiento de aguas residuales</li>
      <li><strong>Secundaria:</strong> Yo reporto, mi Abancay responde</li>
    </ul>

    <h2>La ciencia también empieza en Inicial</h2>
    <p>Los niños de Inicial tuvieron su propia feria. Entre risas y mezclas hicieron plastilina casera, burbujas, pinturas naturales con ingredientes de la cocina y un volcán en erupción. Estos fueron los proyectos ganadores de cada edad:</p>
    <ul>
      <li><strong>2 años:</strong> Burbujas que rebotan</li>
      <li><strong>3 años:</strong> Elaboración de plastilinas caseras</li>
      <li><strong>4 años:</strong> Gomitas de sangrecita</li>
      <li><strong>5 años:</strong> Venta infinita</li>
    </ul>

    <p>Felicitaciones a todos los participantes. La ciencia comienza con una pregunta y puede terminar en un gran descubrimiento.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/eureka-secundaria.webp',
        ancho: 1444,
        alto: 952,
        alt: 'Dos estudiantes de Secundaria junto al panel del proyecto «Yo reporto, mi Abancay responde»',
        encuadre: '50% 40%',
      },
      {
        src: '/assets/blog/noticias/eureka-inicial.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Niñas de Inicial con bata blanca vierten agua en un frasco',
      },
      {
        src: '/assets/blog/noticias/eureka-burbujas.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Niños de Inicial en la mesa del proyecto «Burbujas que rebotan»',
      },
    ],
  },
  'juegos-florales-2026-segundo-lugar': {
    contenido: `
    <p>Tres estudiantes de <strong>Primaria</strong>, acompañados por su asesor, obtuvieron el <strong>segundo lugar</strong> en la categoría de <strong>ensamble</strong> de los Juegos Florales Escolares Nacionales, en la <strong>etapa UGEL Abancay</strong>.</p>

    <p>Su presentación dejó en alto el nombre del colegio.</p>

    <p>Muchas felicidades a nuestros músicos y a su asesor.</p>
    `,
  },
  'natacion-etapa-regional-2026': {
    contenido: `
    <p>Uno de nuestros estudiantes de <strong>2.° de Secundaria</strong> se clasificó para la <strong>etapa regional</strong> de natación de los Juegos Escolares Deportivos y Paradeportivos (JEDPA), en la categoría B.</p>

    <h2>Sus resultados</h2>
    <ul>
      <li>1 medalla de oro</li>
      <li>2 medallas de plata</li>
      <li>1 medalla de bronce</li>
    </ul>

    <h2>Un año de mucho trabajo</h2>
    <p>En julio ya había ganado medallas en todas sus pruebas: 100 metros pecho, 100 metros libre, 400 metros libre y 50 metros espalda.</p>

    <p>Lo felicitamos por su disciplina, y agradecemos el apoyo de sus entrenadores y de toda la comunidad educativa.</p>
    `,
  },
  'voluntariado-puente-pachachaca': {
    contenido: `
    <p>Los estudiantes de <strong>Secundaria</strong> celebraron las Fiestas Patrias de una forma distinta: con un voluntariado para limpiar el <strong>puente Pachachaca</strong>.</p>

    <p>El amor a la patria también se demuestra cuidando nuestros espacios naturales y trabajando en equipo. Son acciones pequeñas que hacen una gran diferencia.</p>

    <p>Gracias a todos los estudiantes por su esfuerzo y su compromiso.</p>
    `,
  },
  'feria-crea-y-saborea-2026': {
    contenido: `
    <p>El sábado <strong>18 de julio</strong>, el frente del colegio se convirtió en la feria <strong>Crea y Saborea</strong>, abierta a las familias y a toda la ciudad.</p>

    <h2>Zona Crea</h2>
    <p>Los estudiantes mostraron productos ideados y hechos por ellos, como jabones artesanales de café.</p>

    <h2>Zona Saborea</h2>
    <p>Hubo comida para todos los gustos: brochetas de fruta, crepes saludables, mermelada, gomitas nutritivas, kekes, cheesecake y coxinhas. También hubo mesas dedicadas a las regiones del Perú.</p>

    <h2>Cultura peruana</h2>
    <p>Las presentaciones culturales completaron una jornada pensada para celebrar nuestra identidad en el mes de la patria.</p>

    <p>Gracias a todas las familias que nos visitaron y apoyaron a los estudiantes.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/crea-y-saborea-danza.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Niños de Inicial con trajes típicos, en fila en la calle del colegio',
        encuadre: '50% 35%',
      },
      {
        src: '/assets/blog/noticias/crea-y-saborea-costa.webp',
        ancho: 1500,
        alto: 1208,
        alt: 'Estudiantes en el puesto dedicado a la región Costa',
        encuadre: '50% 100%',
      },
      {
        src: '/assets/blog/noticias/crea-y-saborea-mesa.webp',
        ancho: 1500,
        alto: 1110,
        alt: 'Dos estudiantes en su mesa, con vasos de jugo y flores',
        encuadre: '50% 30%',
      },
    ],
  },
  'dia-del-campesino-2026': {
    contenido: `
    <p>El <strong>24 de junio</strong> rendimos homenaje al campesino peruano, que con su trabajo diario y su sabiduría lleva los alimentos a nuestras mesas.</p>

    <h2>La mesa de 4.° grado</h2>
    <p>Los estudiantes de <strong>4.° grado</strong> compartieron una mesa andina con papas, choclo y queso, y platos tan nuestros como el cuy chactado.</p>

    <h2>También en Inicial</h2>
    <p>Los más pequeños también honraron la labor de los campesinos con platos andinos.</p>

    <p>Gracias a los docentes y a los padres de familia, que hicieron posible esta actividad.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/campesino-grupo.webp',
        ancho: 1500,
        alto: 930,
        alt: 'Estudiantes de 4.° grado junto a la mesa andina',
      },
      {
        src: '/assets/blog/noticias/campesino-platos.webp',
        ancho: 1004,
        alto: 669,
        alt: 'Choclo, queso y otros alimentos sobre una manta de colores',
      },
      {
        src: '/assets/blog/noticias/campesino-aula.webp',
        ancho: 1331,
        alto: 860,
        alt: 'Estudiantes sentados en círculo en su aula, uno de ellos con poncho',
      },
    ],
  },
  'semana-educacion-inicial-2026': {
    contenido: `
    <p>La Educación Inicial cumplió <strong>95 años</strong> y nuestros niños de 2, 3, 4 y 5 años lo celebraron con una semana entera de actividades, del 18 al 25 de mayo.</p>

    <h2>Guerra de colores</h2>
    <p>Entre dibujos y témperas, los niños llenaron el colegio de color y demostraron que la imaginación no tiene límites.</p>

    <h2>Minichefs</h2>
    <p>Los de 2 y 3 años prepararon una causa rellena. Se lavaron las manos, pelaron las papas y compartieron el plato con el personal del colegio.</p>

    <h2>Paseo al mirador</h2>
    <p>Los de 4 y 5 años viajaron en bus hasta el mirador, caminaron por el bosque de pinos y visitaron el zoológico.</p>

    <h2>Pasarela de polos locos</h2>
    <p>Cada niño desfiló con un polo diseñado en casa junto a sus padres, con las cosas que más le gustan. Presentarse delante de los demás les ayuda a ganar seguridad y autonomía.</p>

    <h2>Gran fiesta</h2>
    <p>La semana terminó en el patio, con globos, baile, sillas musicales y juegos con bloques gigantes.</p>

    <p>Gracias a las maestras por su entrega y a las familias por su apoyo.</p>
    `,
  },
  'concurso-matematicas-uni-2026': {
    contenido: `
    <p>Tres estudiantes del colegio se clasificaron para la <strong>segunda ronda, a nivel nacional</strong>, del Concurso de Matemáticas que organiza la <strong>Universidad Nacional de Ingeniería (UNI)</strong>.</p>

    <p>La Dirección, los docentes y toda la comunidad educativa los felicitan por este logro, que refleja su esfuerzo y su dedicación al estudio.</p>

    <p>Les deseamos el mayor de los éxitos en la siguiente fase.</p>
    `,
  },
  'dia-de-la-madre-2026': {
    contenido: `
    <p>El colegio se vistió de gala para celebrar a las mamás en una jornada de risas, aplausos y mucha emoción.</p>

    <h2>Un número de cada nivel</h2>
    <ul>
      <li><strong>Inicial:</strong> tiernas coreografías que se ganaron al público</li>
      <li><strong>Primaria:</strong> mucho talento y carisma en el escenario</li>
      <li><strong>Secundaria:</strong> puestas en escena llenas de creatividad y fuerza</li>
    </ul>

    <h2>También papás y docentes</h2>
    <p>Los padres de familia y los docentes prepararon sus propios números para las mamás presentes.</p>

    <p>Gracias a todas ellas por ser el motor de cada hogar y la inspiración de nuestros estudiantes.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/dia-madre-danza.webp',
        ancho: 1213,
        alto: 809,
        alt: 'Estudiantes con chalecos morados y sombreros después de su danza',
      },
      {
        src: '/assets/blog/noticias/dia-madre-violin.webp',
        ancho: 1024,
        alto: 1331,
        alt: 'Un estudiante toca el violín frente a su atril',
        encuadre: '50% 24%',
      },
    ],
  },
  'aniversario-153-apurimac': {
    contenido: `
    <p>Apurímac cumplió <strong>153 años</strong> y en el colegio lo celebramos con un recorrido por sus siete provincias. Los estudiantes de cada grado prepararon las danzas, los sabores y las costumbres de una de ellas.</p>

    <h2>Un recorrido por la región</h2>
    <ul>
      <li><strong>Abancay:</strong> el carnaval abanquino y el tallarín de casa con gallina</li>
      <li><strong>Andahuaylas:</strong> tierra de los chancas, con el Pukllay y sus papas</li>
      <li><strong>Antabamba:</strong> la magia de las huaylías</li>
      <li><strong>Aymaraes:</strong> la tradición del Señor de Ánimas y los baños de Pincahuacho</li>
      <li><strong>Cotabambas:</strong> la fuerza del Yawar Fiesta y sus vestimentas</li>
      <li><strong>Grau:</strong> la poesía y la música de Chuquibambilla</li>
      <li><strong>Chincheros:</strong> el «Jardín de Apurímac» y sus danzas de cosecha</li>
    </ul>

    <h2>Tesoros de Apurímac</h2>
    <p>Los estudiantes participaron también en el concurso de reels «Tesoros de Apurímac», con videos sobre la región. Hubo cinco categorías, de Inicial a Secundaria, y el público eligió a los ganadores con sus votos.</p>

    <h2>Desfile cívico escolar</h2>
    <p>Primaria participó en el desfile por el aniversario de la región y obtuvo un puesto de honor.</p>
    `,
  },
  'dia-del-libro-2026': {
    contenido: `
    <p>Este <strong>Día del Libro</strong>, los estudiantes de <strong>Secundaria</strong> fueron los cuentacuentos, y su público, los niños de <strong>Inicial y Primaria</strong>. Con voces divertidas y mucha creatividad, compartieron con ellos cuentos y aventuras.</p>

    <h2>Por qué lo hacemos</h2>
    <ul>
      <li>Acerca a los niños a la lectura desde pequeños</li>
      <li>Ayuda a los mayores a desarrollar el liderazgo y la empatía</li>
      <li>Une a estudiantes de todas las edades</li>
    </ul>

    <p>Las caras de asombro de los pequeños y el compromiso de los mayores nos recuerdan que un libro es un sueño que tienes en tus manos.</p>
    `,
  },
  'juramentacion-policia-escolar-2026': {
    contenido: `
    <p>El miércoles <strong>1 de abril</strong> celebramos la ceremonia de juramentación de la <strong>Policía Escolar 2026</strong>.</p>

    <h2>Su compromiso</h2>
    <p>Los policías escolares y los brigadistas velarán durante el año por el orden, el compañerismo y los valores del colegio. Ser policía escolar no es solo llevar un distintivo: es ser el ejemplo que los demás querrán seguir.</p>

    <p>Felicitamos a todos los que dijeron «¡Sí, juro!» y les deseamos muchos éxitos en su labor.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/policia-escolar-formacion.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'La formación completa de policías escolares en el patio techado',
        encuadre: '50% 70%',
      },
      {
        src: '/assets/blog/noticias/policia-escolar-juramento.webp',
        ancho: 1174,
        alto: 1151,
        alt: 'Un estudiante y una mujer con los brazos extendidos durante la juramentación',
        encuadre: '50% 55%',
      },
      {
        src: '/assets/blog/noticias/policia-escolar-insignia.webp',
        ancho: 1188,
        alto: 1150,
        alt: 'Un hombre coloca el distintivo a una estudiante',
        encuadre: '50% 12%',
      },
    ],
  },
  'dia-mundial-del-agua-2026': {
    contenido: `
    <p>Por el <strong>Día Mundial del Agua</strong>, los niños de <strong>Inicial</strong> visitaron todos los salones de Primaria y Secundaria para hablar a sus compañeros del buen uso y el cuidado del agua.</p>

    <h2>Lo que hacemos en el colegio</h2>
    <ul>
      <li>Cerramos bien los caños después de lavarnos las manos</li>
      <li>Usamos solo el agua necesaria en nuestros proyectos</li>
      <li>Aprendemos el ciclo del agua y por qué es importante para la vida</li>
    </ul>

    <p>Enseñemos también con el ejemplo en casa: cada gota cuenta para el futuro de nuestros niños.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/dia-agua-gota.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'La gota de agua y los niños ante el mural «Feliz Día del Agua»',
        encuadre: '50% 45%',
      },
      {
        src: '/assets/blog/noticias/dia-agua-salon.webp',
        ancho: 1475,
        alto: 983,
        alt: 'Los niños de Inicial presentan su mensaje en otro salón',
      },
      {
        src: '/assets/blog/noticias/dia-agua-mensajes.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Niños con gotas de papel en la espalda que dicen «Cuidar el agua es cuidar la vida»',
        encuadre: '50% 80%',
      },
    ],
  },
  'ingresantes-primera-opcion-2026': {
    contenido: `
    <p>Cuatro estudiantes del colegio ya tienen su lugar en la universidad. Lo consiguieron en la modalidad de <strong>Primera Opción 2026</strong>, dirigida a quienes están por terminar la Secundaria.</p>

    <h2>Las carreras que eligieron</h2>
    <ul>
      <li><strong>Derecho:</strong> dos estudiantes</li>
      <li><strong>Medicina Humana:</strong> dos estudiantes</li>
    </ul>

    <p>Verlos empezar la carrera que soñaban es el resultado de su esfuerzo y de la exigencia académica con la que se prepararon. ¡Felicitaciones a los cuatro!</p>
    `,
  },
  'dia-internacional-educacion-24-enero': {
    contenido: `
    <p>El <strong>24 de enero</strong> se celebra el <strong>Día Internacional de la Educación</strong>, una fecha establecida por la Organización de las Naciones Unidas (ONU) para reconocer el papel fundamental que desempeña la educación en la construcción de sociedades más justas, pacíficas y sostenibles. En el <strong>Colegio Santa María Laura de Abancay</strong>, nos unimos a esta celebración mundial reafirmando nuestro compromiso inquebrantable con una educación de calidad, inclusiva y equitativa para todos nuestros estudiantes.</p>

    <h2>El significado del Día Internacional de la Educación</h2>
    <p>Este día nos recuerda que la educación es un derecho humano fundamental y un bien público que debe estar al alcance de todos, sin distinción. La educación no solo transmite conocimientos, sino que también desarrolla habilidades, valores y actitudes que permiten a las personas participar plenamente en la sociedad y contribuir al desarrollo sostenible.</p>

    <h2>Nuestro compromiso con la educación de calidad</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, entendemos que una educación de calidad va más allá de la transmisión de conocimientos académicos. Nuestro modelo educativo se fundamenta en:</p>

    <ul>
      <li><strong>Educación personalizada:</strong> Reconocemos que cada estudiante es único y requiere atención individualizada para desarrollar su máximo potencial.</li>
      <li><strong>Formación integral:</strong> Desarrollamos no solo las competencias académicas, sino también los valores, habilidades sociales y emocionales de nuestros estudiantes.</li>
      <li><strong>Metodologías innovadoras:</strong> Implementamos el Aprendizaje Basado en Proyectos (ABP) y otras metodologías activas que hacen del aprendizaje una experiencia significativa.</li>
      <li><strong>Inclusión y equidad:</strong> Trabajamos para que todos nuestros estudiantes, independientemente de sus circunstancias, tengan acceso a una educación de excelencia.</li>
    </ul>

    <h2>Actividades de celebración</h2>
    <p>Para conmemorar este día tan importante, realizamos diversas actividades en nuestra comunidad educativa:</p>

    <ul>
      <li>Reflexiones sobre el derecho a la educación y su importancia para el desarrollo personal y social</li>
      <li>Presentaciones de proyectos estudiantiles que demuestran aprendizajes significativos</li>
      <li>Charlas sobre la importancia de la educación continua y el aprendizaje a lo largo de la vida</li>
      <li>Reconocimiento a docentes y estudiantes que destacan por su compromiso con la excelencia educativa</li>
    </ul>

    <h2>El impacto de la educación en nuestra comunidad</h2>
    <p>La educación que brindamos en el <strong>Colegio Santa María Laura</strong> tiene un impacto profundo en nuestra comunidad de Abancay. Formamos estudiantes que:</p>

    <ul>
      <li>Están preparados académicamente para continuar estudios superiores</li>
      <li>Poseen valores sólidos que los guían en sus decisiones</li>
      <li>Desarrollan habilidades para la vida que les permiten enfrentar los desafíos del futuro</li>
      <li>Contribuyen positivamente a su comunidad y al desarrollo del país</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>El <strong>Día Internacional de la Educación</strong> no es solo una fecha para celebrar, sino también una oportunidad para reflexionar sobre nuestro compromiso continuo con la excelencia educativa. En el <strong>Colegio Santa María Laura</strong>, trabajamos cada día para brindar una educación que transforme vidas y construya un futuro mejor para nuestros estudiantes y nuestra comunidad.</p>

    <p>Reafirmamos nuestro compromiso de seguir siendo un referente en educación de calidad en Abancay, Apurímac, formando estudiantes íntegros, competentes y comprometidos con el bien común.</p>
    `,
  },
  'segundo-dia-logro-colegio-santa-maria-laura': {
    contenido: `
    <p>El <strong>Segundo Día del Logro</strong> del <strong>Colegio Santa María Laura</strong> fue una jornada extraordinaria que reunió a toda nuestra comunidad educativa para celebrar los aprendizajes, proyectos y competencias desarrolladas por nuestros estudiantes durante el año escolar 2024. Este evento representa uno de los momentos más significativos de nuestro calendario académico, donde los estudiantes son los protagonistas y demuestran todo lo que han aprendido.</p>

    <h2>¿Qué es el Día del Logro?</h2>
    <p>El <strong>Día del Logro</strong> es una estrategia pedagógica que permite evidenciar los aprendizajes alcanzados por los estudiantes durante el año escolar. Es un espacio donde los estudiantes demuestran sus competencias, habilidades y conocimientos adquiridos a través de la presentación de proyectos, exposiciones, demostraciones prácticas y actividades diversas.</p>

    <h2>Proyectos y presentaciones destacadas</h2>
    <p>Durante el <strong>Segundo Día del Logro</strong>, nuestros estudiantes de todos los niveles presentaron una gran variedad de proyectos y trabajos que evidenciaron sus aprendizajes:</p>

    <h3>Nivel Inicial</h3>
    <ul>
      <li>Presentaciones de cuentos y narraciones creadas por los niños</li>
      <li>Exposición de trabajos artísticos y manualidades</li>
      <li>Demostraciones de habilidades psicomotoras y desarrollo del lenguaje</li>
      <li>Actividades lúdicas que mostraron el aprendizaje a través del juego</li>
    </ul>

    <h3>Nivel Primaria</h3>
    <ul>
      <li>Proyectos de ciencias naturales con experimentos demostrativos</li>
      <li>Presentaciones de investigaciones sobre temas de interés local</li>
      <li>Exposiciones de trabajos en matemáticas aplicadas</li>
      <li>Muestras de proyectos STEAM (Ciencia, Tecnología, Ingeniería, Arte y Matemáticas)</li>
      <li>Presentaciones de proyectos de lectura y escritura creativa</li>
    </ul>

    <h3>Nivel Secundaria</h3>
    <ul>
      <li>Proyectos de investigación científica de mayor complejidad</li>
      <li>Desarrollo de aplicaciones y soluciones tecnológicas</li>
      <li>Proyectos de emprendimiento y responsabilidad social</li>
      <li>Presentaciones de proyectos interdisciplinarios</li>
      <li>Demostraciones de competencias en diferentes áreas del conocimiento</li>
    </ul>

    <h2>Metodología aplicada</h2>
    <p>Los proyectos presentados fueron desarrollados utilizando metodologías activas, especialmente el <strong>Aprendizaje Basado en Proyectos (ABP)</strong>, que permitió a los estudiantes:</p>

    <ul>
      <li>Identificar problemas reales de su entorno</li>
      <li>Investigar y buscar soluciones innovadoras</li>
      <li>Trabajar colaborativamente en equipos</li>
      <li>Desarrollar competencias del siglo XXI</li>
      <li>Aplicar conocimientos de manera práctica y significativa</li>
    </ul>

    <h2>Participación de la comunidad</h2>
    <p>El <strong>Día del Logro</strong> contó con la participación activa de:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Protagonistas principales, presentando sus aprendizajes con orgullo y entusiasmo</li>
      <li><strong>Docentes:</strong> Guiando y acompañando a los estudiantes en sus presentaciones</li>
      <li><strong>Padres de familia:</strong> Asistiendo y celebrando los logros de sus hijos</li>
      <li><strong>Directivos:</strong> Reconociendo el esfuerzo y dedicación de toda la comunidad educativa</li>
    </ul>

    <h2>Reconocimientos y logros</h2>
    <p>Durante el evento, se reconocieron diversos logros de nuestros estudiantes:</p>

    <ul>
      <li>Proyectos destacados por su innovación y creatividad</li>
      <li>Mejores presentaciones en cada nivel educativo</li>
      <li>Reconocimiento a estudiantes que mostraron mayor crecimiento académico</li>
      <li>Premios a proyectos que demostraron impacto positivo en la comunidad</li>
    </ul>

    <h2>Impacto en el aprendizaje</h2>
    <p>El <strong>Día del Logro</strong> tiene un impacto significativo en el proceso de aprendizaje de nuestros estudiantes:</p>

    <ul>
      <li>Fortalece la autoestima y confianza de los estudiantes</li>
      <li>Motiva a los estudiantes a seguir aprendiendo y mejorando</li>
      <li>Permite a los docentes evaluar el impacto de sus estrategias pedagógicas</li>
      <li>Involucra a las familias en el proceso educativo de sus hijos</li>
      <li>Celebra el esfuerzo y dedicación de toda la comunidad educativa</li>
    </ul>

    <h2>Compromiso con la excelencia</h2>
    <p>El <strong>Segundo Día del Logro</strong> refleja nuestro compromiso continuo con la excelencia educativa. En el <strong>Colegio Santa María Laura</strong>, creemos que es fundamental reconocer y celebrar los aprendizajes de nuestros estudiantes, ya que esto fortalece su motivación y les demuestra que su esfuerzo tiene valor y significado.</p>

    <p>Continuaremos realizando este tipo de eventos que evidencian la calidad de la educación que brindamos y el compromiso de nuestros estudiantes con su propio aprendizaje y desarrollo integral.</p>
    `,
    galeria: [
      {
        src: '/assets/secundaria/dia-del-logro.webp',
        ancho: 1900,
        alto: 928,
        alt: 'Estudiantes de Secundaria preparan su mesa de Ciencia y Tecnología',
      },
      {
        src: '/assets/secundaria/experimento.webp',
        ancho: 1100,
        alto: 1294,
        alt: 'Una estudiante explica un experimento con dos globos',
        encuadre: '50% 8%',
      },
      {
        src: '/assets/educacion-formativa/exposicion.webp',
        ancho: 1900,
        alto: 937,
        alt: 'Exposición de los trabajos de Matemática y Comunicación',
      },
    ],
  },
  'campana-navidad-laureana-solidaria': {
    contenido: `
    <p>La <strong>Campaña Navidad Laureana Solidaria</strong> es una de las iniciativas más significativas del <strong>Colegio Santa María Laura</strong>, donde toda nuestra comunidad educativa se une para llevar alegría, esperanza y apoyo a familias necesitadas de nuestra querida ciudad de Abancay. Esta campaña refleja los valores de solidaridad, generosidad y amor al prójimo que caracterizan a nuestra institución.</p>

    <h2>El espíritu de la campaña</h2>
    <p>La <strong>Navidad Laureana Solidaria</strong> nace del deseo de compartir con quienes más lo necesitan, especialmente durante una época tan significativa como la Navidad. Esta iniciativa busca no solo brindar ayuda material, sino también transmitir esperanza, cariño y el mensaje de que nadie está solo en nuestra comunidad.</p>

    <h2>Organización y participación</h2>
    <p>La campaña involucra a toda nuestra comunidad educativa:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Participan activamente en la recolección de donaciones, organización de actividades y entrega de ayuda</li>
      <li><strong>Padres de familia:</strong> Contribuyen con donaciones y apoyo logístico</li>
      <li><strong>Docentes y personal:</strong> Coordinan y organizan las actividades de la campaña</li>
      <li><strong>Dirección:</strong> Lidera y apoya la iniciativa institucional</li>
    </ul>

    <h2>Actividades realizadas</h2>
    <p>Durante la <strong>Campaña Navidad Laureana Solidaria</strong>, se realizaron diversas actividades:</p>

    <h3>Recolección de donaciones</h3>
    <ul>
      <li>Alimentos no perecederos para canastas navideñas</li>
      <li>Juguetes nuevos para niños y niñas</li>
      <li>Ropa y calzado en buen estado</li>
      <li>Artículos de primera necesidad</li>
      <li>Materiales escolares para el próximo año</li>
    </ul>

    <h3>Actividades de entrega</h3>
    <ul>
      <li>Visitas a familias identificadas como necesitadas</li>
      <li>Entrega de canastas navideñas con alimentos y regalos</li>
      <li>Actividades recreativas para niños</li>
      <li>Momentos de compartir y compañía</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>Esta campaña fortalece valores fundamentales en nuestros estudiantes:</p>

    <ul>
      <li><strong>Solidaridad:</strong> Aprender a compartir con quienes más lo necesitan</li>
      <li><strong>Generosidad:</strong> Dar sin esperar nada a cambio</li>
      <li><strong>Empatía:</strong> Ponerse en el lugar del otro y comprender sus necesidades</li>
      <li><strong>Responsabilidad social:</strong> Reconocer nuestro deber de ayudar a nuestra comunidad</li>
      <li><strong>Gratitud:</strong> Valorar lo que tenemos y compartirlo con otros</li>
    </ul>

    <h2>Impacto en la comunidad</h2>
    <p>La <strong>Campaña Navidad Laureana Solidaria</strong> tiene un impacto positivo tanto en las familias beneficiadas como en nuestra comunidad educativa:</p>

    <ul>
      <li>Lleva alegría y esperanza a familias que atraviesan dificultades</li>
      <li>Fortalece los vínculos entre nuestra comunidad educativa y la comunidad de Abancay</li>
      <li>Forma en nuestros estudiantes una conciencia social y solidaria</li>
      <li>Demuestra que la educación va más allá del aula y se extiende a la comunidad</li>
    </ul>

    <h2>Testimonios y experiencias</h2>
    <p>Los estudiantes que participaron en la campaña compartieron experiencias significativas:</p>

    <ul>
      <li>"Fue increíble ver la sonrisa de los niños al recibir sus regalos"</li>
      <li>"Aprendí que dar es más gratificante que recibir"</li>
      <li>"Me di cuenta de lo afortunado que soy y quiero ayudar más"</li>
      <li>"Esta experiencia me enseñó el verdadero significado de la Navidad"</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>La <strong>Campaña Navidad Laureana Solidaria</strong> no es una actividad aislada, sino parte de nuestro compromiso continuo con la formación en valores y la responsabilidad social. En el <strong>Colegio Santa María Laura</strong>, creemos que la educación debe formar ciudadanos comprometidos con el bien común y capaces de contribuir positivamente a su comunidad.</p>

    <p>Continuaremos realizando este tipo de iniciativas que fortalecen los valores de nuestros estudiantes y demuestran que la educación va más allá de las aulas, extendiéndose a la construcción de una sociedad más justa y solidaria.</p>
    `,
    galeria: [
      {
        src: '/assets/blog/noticias/campana-tribuna.webp',
        ancho: 1500,
        alto: 997,
        alt: 'Estudiantes y niños del hogar reunidos en las gradas del patio',
      },
      {
        src: '/assets/formacion-de-valores/entrega.webp',
        ancho: 1200,
        alto: 1140,
        alt: 'Una estudiante entrega un regalo',
      },
      {
        src: '/assets/blog/noticias/campana-entrega.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Entrega de los regalos en el patio del hogar',
      },
    ],
  },
  'conmemoracion-batalla-ayacucho': {
    contenido: `
    <p>El <strong>9 de diciembre</strong> conmemoramos uno de los acontecimientos más importantes de nuestra historia: la <strong>Batalla de Ayacucho</strong>, librada en 1824, que marcó el fin definitivo del dominio español en América del Sur y consolidó la independencia de nuestro continente. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a reflexionar sobre el valor, la libertad, la identidad nacional y los principios que deben guiar a los ciudadanos peruanos.</p>

    <h2>El significado histórico de la Batalla de Ayacucho</h2>
    <p>La <strong>Batalla de Ayacucho</strong>, también conocida como la Batalla de la Quinua, fue el enfrentamiento decisivo de las guerras de independencia hispanoamericanas. Esta batalla, librada en las pampas de Ayacucho, selló la independencia de América del Sur y marcó el fin de casi tres siglos de dominio colonial español en nuestro continente.</p>

    <h2>Actividades de conmemoración</h2>
    <p>Para conmemorar esta fecha tan importante, realizamos diversas actividades educativas:</p>

    <h3>Reflexiones históricas</h3>
    <ul>
      <li>Charlas sobre el contexto histórico de la batalla</li>
      <li>Análisis de las causas y consecuencias de la independencia</li>
      <li>Estudio de los personajes históricos que participaron en la batalla</li>
      <li>Reflexión sobre el significado de la libertad y la independencia</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Representaciones teatrales sobre la batalla</li>
      <li>Creación de murales y trabajos artísticos</li>
      <li>Presentaciones de danzas tradicionales</li>
      <li>Recitales de poesía patriótica</li>
    </ul>

    <h3>Proyectos de investigación</h3>
    <ul>
      <li>Investigaciones sobre los héroes de la batalla</li>
      <li>Análisis del impacto de la independencia en el Perú</li>
      <li>Estudios sobre la construcción de la identidad nacional</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La conmemoración de la <strong>Batalla de Ayacucho</strong> nos permite reflexionar sobre valores fundamentales:</p>

    <ul>
      <li><strong>Valor y coraje:</strong> Los héroes de Ayacucho demostraron un valor extraordinario al luchar por la libertad</li>
      <li><strong>Libertad:</strong> La independencia nos recuerda el valor de la libertad y la importancia de defenderla</li>
      <li><strong>Identidad nacional:</strong> La batalla es parte fundamental de nuestra identidad como nación</li>
      <li><strong>Unidad:</strong> La victoria fue posible gracias a la unión de diferentes pueblos y culturas</li>
      <li><strong>Patriotismo:</strong> El amor a la patria y el compromiso con el bien común</li>
    </ul>

    <h2>Héroes de la batalla</h2>
    <p>Durante las actividades, nuestros estudiantes conocieron y reflexionaron sobre los héroes de la <strong>Batalla de Ayacucho</strong>:</p>

    <ul>
      <li><strong>Antonio José de Sucre:</strong> El Gran Mariscal de Ayacucho, estratega de la victoria</li>
      <li><strong>Simón Bolívar:</strong> El Libertador, visionario de la independencia americana</li>
      <li><strong>José de la Mar:</strong> Héroe peruano que participó en la batalla</li>
      <li>Y todos los soldados anónimos que dieron su vida por la libertad</li>
    </ul>

    <h2>Reflexión sobre la independencia</h2>
    <p>La conmemoración nos invita a reflexionar sobre el verdadero significado de la independencia:</p>

    <ul>
      <li>La independencia no fue solo un hecho histórico, sino un proceso que continúa</li>
      <li>Ser independientes significa ser libres para tomar nuestras propias decisiones</li>
      <li>La verdadera independencia se construye día a día con trabajo, honestidad y compromiso</li>
      <li>Debemos honrar la memoria de nuestros héroes siendo buenos ciudadanos</li>
    </ul>

    <h2>Formación de ciudadanos</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, creemos que conocer nuestra historia es fundamental para formar ciudadanos responsables. La conmemoración de la <strong>Batalla de Ayacucho</strong> nos permite:</p>

    <ul>
      <li>Fortalecer el sentido de pertenencia y orgullo nacional</li>
      <li>Comprender que la libertad se gana y se mantiene con responsabilidad</li>
      <li>Valorar los sacrificios de quienes lucharon por nuestra independencia</li>
      <li>Inspirar a nuestros estudiantes a ser ciudadanos comprometidos con el bien común</li>
    </ul>

    <h2>Compromiso con la historia</h2>
    <p>La conmemoración de la <strong>Batalla de Ayacucho</strong> refuerza nuestro compromiso de formar estudiantes que conozcan, valoren y honren nuestra historia. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo el conocimiento de nuestra historia patria como parte fundamental de la formación integral de nuestros estudiantes.</p>
    `,
  },
  'dia-inmaculada-concepcion': {
    contenido: `
    <p>El <strong>8 de diciembre</strong> celebramos el <strong>Día de la Inmaculada Concepción</strong>, una de las festividades más importantes del calendario católico. En el <strong>Colegio Santa María Laura</strong>, esta fecha tiene un significado especial, ya que nos invita a reflexionar sobre los valores cristianos que fundamentan nuestro proyecto educativo y la fe que guía nuestra misión de formar estudiantes íntegros y comprometidos con el bien.</p>

    <h2>El significado de la Inmaculada Concepción</h2>
    <p>La <strong>Inmaculada Concepción</strong> es el dogma católico que proclama que la Virgen María fue preservada del pecado original desde el momento de su concepción. Esta celebración nos invita a reflexionar sobre la pureza, la gracia divina y el ejemplo de vida que representa la Virgen María para los cristianos.</p>

    <h2>Celebración en nuestro colegio</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, conmemoramos esta fecha con diversas actividades que fortalecen nuestra identidad católica y nuestros valores:</p>

    <h3>Actividades religiosas</h3>
    <ul>
      <li>Misa especial en honor a la Inmaculada Concepción</li>
      <li>Oración comunitaria con toda la comunidad educativa</li>
      <li>Reflexiones sobre el ejemplo de la Virgen María</li>
      <li>Actividades de formación religiosa para estudiantes</li>
    </ul>

    <h3>Actividades formativas</h3>
    <ul>
      <li>Charlas sobre los valores que representa la Virgen María</li>
      <li>Talleres sobre la importancia de la pureza y la integridad</li>
      <li>Reflexiones sobre el papel de la mujer en la sociedad</li>
      <li>Actividades que promueven el respeto y la dignidad humana</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> nos permite reflexionar sobre valores fundamentales:</p>

    <ul>
      <li><strong>Pureza e integridad:</strong> El ejemplo de la Virgen María nos invita a vivir con pureza de corazón e integridad</li>
      <li><strong>Humildad:</strong> La humildad de María es un ejemplo para todos</li>
      <li><strong>Obediencia a Dios:</strong> El "sí" de María nos enseña la importancia de seguir la voluntad divina</li>
      <li><strong>Servicio:</strong> María se puso al servicio de los demás, especialmente de su prima Isabel</li>
      <li><strong>Fe:</strong> La fe inquebrantable de María es un modelo para nuestra vida</li>
    </ul>

    <h2>Formación en valores cristianos</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, la formación en valores cristianos es parte fundamental de nuestro proyecto educativo. La celebración de la <strong>Inmaculada Concepción</strong> nos permite:</p>

    <ul>
      <li>Fortalecer la identidad católica de nuestra institución</li>
      <li>Promover valores que guíen la vida de nuestros estudiantes</li>
      <li>Ofrecer espacios de reflexión y crecimiento espiritual</li>
      <li>Formar estudiantes con principios sólidos y valores cristianos</li>
    </ul>

    <h2>Respeto a la libertad religiosa</h2>
    <p>Si bien el <strong>Colegio Santa María Laura</strong> tiene una identidad católica, respetamos profundamente la libertad religiosa de todos los miembros de nuestra comunidad. Las actividades religiosas son de carácter voluntario, y quienes profesan otras creencias son tratados con el mismo respeto y consideración.</p>

    <h2>Impacto en la formación</h2>
    <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> tiene un impacto positivo en la formación de nuestros estudiantes:</p>

    <ul>
      <li>Fortalecimiento de valores morales y éticos</li>
      <li>Desarrollo de la dimensión espiritual</li>
      <li>Promoción del respeto y la dignidad humana</li>
      <li>Formación de una conciencia moral sólida</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> refuerza nuestro compromiso de formar estudiantes con valores cristianos sólidos. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo la formación religiosa y espiritual como parte integral de la educación que brindamos, siempre con respeto a la libertad de conciencia y en un ambiente de tolerancia y comprensión.</p>
    `,
  },
  'batalla-tarapaca': {
    contenido: `
    <p>El <strong>27 de noviembre</strong> conmemoramos la <strong>Batalla de Tarapacá</strong>, un episodio heroico de la Guerra del Pacífico donde las fuerzas peruanas, a pesar de las adversidades, demostraron un valor extraordinario. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a recordar el heroísmo de nuestros compatriotas y a fortalecer el amor patrio y la identidad nacional en nuestros estudiantes.</p>

    <h2>El contexto histórico</h2>
    <p>La <strong>Batalla de Tarapacá</strong> tuvo lugar el 27 de noviembre de 1879, durante la Guerra del Pacífico. A pesar de las dificultades y la inferioridad numérica, las tropas peruanas, lideradas por el coronel Andrés Avelino Cáceres, lograron una victoria significativa que demostró el coraje y la determinación del ejército peruano.</p>

    <h2>Actividades de conmemoración</h2>
    <p>Para honrar esta fecha histórica, realizamos diversas actividades educativas:</p>

    <h3>Estudios históricos</h3>
    <ul>
      <li>Análisis del contexto histórico de la Guerra del Pacífico</li>
      <li>Estudio de las estrategias militares utilizadas</li>
      <li>Investigación sobre los héroes de la batalla</li>
      <li>Reflexión sobre las causas y consecuencias del conflicto</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Creación de murales conmemorativos</li>
      <li>Representaciones teatrales sobre la batalla</li>
      <li>Recitales de poesía patriótica</li>
      <li>Exposiciones de trabajos artísticos</li>
    </ul>

    <h2>Héroes de Tarapacá</h2>
    <p>Durante las actividades, nuestros estudiantes conocieron a los héroes de la <strong>Batalla de Tarapacá</strong>:</p>

    <ul>
      <li><strong>Coronel Andrés Avelino Cáceres:</strong> Líder de las fuerzas peruanas, conocido como "El Brujo de los Andes"</li>
      <li><strong>Coronel Francisco Bolognesi:</strong> Héroe que más tarde daría su vida en Arica</li>
      <li>Todos los soldados peruanos que lucharon con valentía y honor</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La conmemoración de la <strong>Batalla de Tarapacá</strong> nos permite reflexionar sobre valores fundamentales:</p>

    <ul>
      <li><strong>Heroísmo:</strong> El valor y la determinación frente a la adversidad</li>
      <li><strong>Patriotismo:</strong> El amor y compromiso con la patria</li>
      <li><strong>Sacrificio:</strong> La disposición de dar todo por la defensa de la nación</li>
      <li><strong>Honor:</strong> La lucha por principios y valores superiores</li>
      <li><strong>Unidad:</strong> La importancia de unirse frente a los desafíos</li>
    </ul>

    <h2>Reflexión sobre la historia</h2>
    <p>La conmemoración nos invita a reflexionar sobre:</p>

    <ul>
      <li>La importancia de conocer nuestra historia para no repetir errores</li>
      <li>El valor de la paz y la resolución pacífica de conflictos</li>
      <li>La necesidad de fortalecer nuestra identidad nacional</li>
      <li>El deber de honrar la memoria de nuestros héroes siendo buenos ciudadanos</li>
    </ul>

    <h2>Formación de ciudadanos</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, creemos que conocer nuestra historia es esencial para formar ciudadanos responsables. La conmemoración de la <strong>Batalla de Tarapacá</strong> nos permite:</p>

    <ul>
      <li>Fortalecer el sentido de pertenencia nacional</li>
      <li>Valorar el sacrificio de quienes defendieron nuestra patria</li>
      <li>Inspirar a nuestros estudiantes a ser ciudadanos comprometidos</li>
      <li>Promover valores de paz, justicia y respeto entre las naciones</li>
    </ul>

    <h2>Compromiso con la memoria histórica</h2>
    <p>La conmemoración de la <strong>Batalla de Tarapacá</strong> refuerza nuestro compromiso de mantener viva la memoria histórica. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo el conocimiento de nuestra historia como parte fundamental de la formación integral de nuestros estudiantes, siempre con el objetivo de formar ciudadanos que honren el pasado y trabajen por un futuro mejor para nuestro país.</p>
    `,
  },
  'dia-derechos-nino': {
    contenido: `
    <p>El <strong>20 de noviembre</strong> celebramos el <strong>Día Universal de los Derechos del Niño</strong>, una fecha establecida por las Naciones Unidas para conmemorar la aprobación de la Convención sobre los Derechos del Niño en 1989. En el <strong>Colegio Santa María Laura</strong>, esta celebración nos invita a reflexionar sobre la importancia de proteger, respetar y promover los derechos fundamentales de todos los niños y niñas.</p>

    <h2>El significado de los derechos del niño</h2>
    <p>Los derechos del niño son aquellos derechos humanos específicos que reconocen las necesidades especiales de protección y cuidado que requieren los menores de edad. Estos derechos incluyen el derecho a la vida, la educación, la salud, la protección contra el abuso y la explotación, y el derecho a participar en decisiones que les afectan.</p>

    <h2>Actividades de celebración</h2>
    <p>Para conmemorar este día tan importante, realizamos diversas actividades educativas:</p>

    <h3>Talleres sobre derechos</h3>
    <ul>
      <li>Talleres interactivos sobre los derechos fundamentales de los niños</li>
      <li>Actividades que enseñan a los estudiantes a reconocer y defender sus derechos</li>
      <li>Charlas sobre la importancia del respeto y la protección de la infancia</li>
      <li>Actividades que promueven la igualdad y la no discriminación</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Creación de murales sobre los derechos del niño</li>
      <li>Presentaciones teatrales que representan los derechos fundamentales</li>
      <li>Concursos de dibujo y expresión artística</li>
      <li>Exposiciones de trabajos estudiantiles</li>
    </ul>

    <h2>Derechos fundamentales promovidos</h2>
    <p>Durante las actividades, enfatizamos los siguientes derechos fundamentales:</p>

    <ul>
      <li><strong>Derecho a la educación:</strong> Todos los niños tienen derecho a una educación de calidad</li>
      <li><strong>Derecho a la salud:</strong> Acceso a servicios de salud adecuados</li>
      <li><strong>Derecho a la protección:</strong> Protección contra el abuso, la violencia y la explotación</li>
      <li><strong>Derecho a la participación:</strong> Derecho a expresar opiniones y ser escuchados</li>
      <li><strong>Derecho a la igualdad:</strong> Todos los niños tienen los mismos derechos, sin discriminación</li>
      <li><strong>Derecho a la identidad:</strong> Derecho a un nombre, nacionalidad y familia</li>
    </ul>

    <h2>Formación en valores</h2>
    <p>La celebración del <strong>Día de los Derechos del Niño</strong> nos permite formar en valores fundamentales:</p>

    <ul>
      <li><strong>Respeto:</strong> Respetar los derechos de todos, especialmente de los más vulnerables</li>
      <li><strong>Empatía:</strong> Ponerse en el lugar de otros niños que pueden estar en situaciones difíciles</li>
      <li><strong>Responsabilidad:</strong> Reconocer que todos tenemos la responsabilidad de proteger a los niños</li>
      <li><strong>Solidaridad:</strong> Apoyar a otros niños que pueden necesitar ayuda</li>
    </ul>

    <h2>Protección en nuestro colegio</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, estamos comprometidos con la protección de los derechos de todos nuestros estudiantes:</p>

    <ul>
      <li>Ambientes seguros y protectores para todos los estudiantes</li>
      <li>Políticas claras contra el acoso y la violencia escolar</li>
      <li>Protocolos de protección y atención a situaciones de vulnerabilidad</li>
      <li>Formación continua de docentes en protección de derechos</li>
      <li>Espacios de escucha y apoyo para los estudiantes</li>
    </ul>

    <h2>Involucramiento de la comunidad</h2>
    <p>La celebración involucra a toda nuestra comunidad educativa:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Aprenden sobre sus derechos y cómo defenderlos</li>
      <li><strong>Docentes:</strong> Se capacitan en protección de derechos y detección de situaciones de riesgo</li>
      <li><strong>Padres de familia:</strong> Reciben información sobre cómo proteger los derechos de sus hijos</li>
      <li><strong>Directivos:</strong> Aseguran que las políticas de protección se implementen correctamente</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>El <strong>Día de los Derechos del Niño</strong> refuerza nuestro compromiso continuo de proteger y promover los derechos de todos nuestros estudiantes. En el <strong>Colegio Santa María Laura</strong>, trabajamos cada día para crear un ambiente donde todos los niños y niñas se sientan seguros, respetados y valorados, y donde sus derechos sean una realidad, no solo una aspiración.</p>
    `,
  },
  'dia-educacion-primaria': {
    contenido: `
    <p>El <strong>17 de noviembre</strong> celebramos el <strong>Día de la Educación Primaria</strong>, una fecha que nos invita a reconocer la importancia fundamental de esta etapa educativa en la formación integral de nuestros estudiantes. En el <strong>Colegio Santa María Laura</strong>, la educación primaria es considerada la base sólida sobre la cual se construyen todos los aprendizajes posteriores y se desarrollan las competencias fundamentales para la vida.</p>

    <h2>La importancia de la educación primaria</h2>
    <p>La <strong>educación primaria</strong> es la etapa educativa que comprende los primeros años de escolaridad formal (de 6 a 11 años aproximadamente). Esta etapa es fundamental porque:</p>

    <ul>
      <li>Establece las bases del aprendizaje permanente</li>
      <li>Desarrolla las competencias fundamentales de lectura, escritura y matemáticas</li>
      <li>Fomenta el desarrollo de habilidades sociales y emocionales</li>
      <li>Construye los valores y principios que guiarán la vida del estudiante</li>
      <li>Prepara para los desafíos académicos y personales futuros</li>
    </ul>

    <h2>Nuestro modelo de educación primaria</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, nuestra propuesta de educación primaria se caracteriza por:</p>

    <h3>Formación integral</h3>
    <ul>
      <li>Desarrollo de competencias académicas sólidas</li>
      <li>Formación en valores y principios</li>
      <li>Desarrollo de habilidades para la vida</li>
      <li>Fomento de la creatividad y el pensamiento crítico</li>
    </ul>

    <h3>Metodologías activas</h3>
    <ul>
      <li>Aprendizaje Basado en Proyectos (ABP)</li>
      <li>Uso de tecnología educativa</li>
      <li>Aprendizaje colaborativo</li>
      <li>Actividades prácticas y experimentales</li>
    </ul>

    <h2>Actividades de celebración</h2>
    <p>Para celebrar el <strong>Día de la Educación Primaria</strong>, realizamos diversas actividades:</p>

    <h3>Presentaciones de aprendizajes</h3>
    <ul>
      <li>Exposición de proyectos desarrollados por los estudiantes</li>
      <li>Demostraciones de competencias adquiridas</li>
      <li>Presentaciones de trabajos destacados</li>
      <li>Muestras de habilidades desarrolladas</li>
    </ul>

    <h3>Actividades recreativas</h3>
    <ul>
      <li>Juegos educativos que refuerzan aprendizajes</li>
      <li>Actividades deportivas y de recreación</li>
      <li>Presentaciones artísticas y culturales</li>
      <li>Celebraciones que unen a toda la comunidad primaria</li>
    </ul>

    <h2>Competencias desarrolladas</h2>
    <p>En nuestra educación primaria, desarrollamos competencias fundamentales:</p>

    <ul>
      <li><strong>Comunicación:</strong> Lectura comprensiva, escritura creativa y expresión oral</li>
      <li><strong>Matemáticas:</strong> Razonamiento lógico, resolución de problemas y pensamiento matemático</li>
      <li><strong>Ciencias:</strong> Observación, experimentación y pensamiento científico</li>
      <li><strong>Valores:</strong> Respeto, responsabilidad, honestidad y solidaridad</li>
      <li><strong>Habilidades sociales:</strong> Trabajo en equipo, comunicación y resolución de conflictos</li>
    </ul>

    <h2>El rol de los docentes</h2>
    <p>Nuestros docentes de primaria desempeñan un rol fundamental:</p>

    <ul>
      <li>Son facilitadores del aprendizaje, no solo transmisores de conocimiento</li>
      <li>Conocen a cada estudiante y adaptan su enseñanza a sus necesidades</li>
      <li>Crean ambientes de aprendizaje motivadores y seguros</li>
      <li>Fomentan el amor por el aprendizaje y la curiosidad</li>
      <li>Forman en valores y principios fundamentales</li>
    </ul>

    <h2>Participación de las familias</h2>
    <p>Reconocemos que la educación primaria es una tarea compartida:</p>

    <ul>
      <li>Las familias son los primeros educadores de sus hijos</li>
      <li>Mantenemos comunicación constante con los padres</li>
      <li>Involucramos a las familias en el proceso educativo</li>
      <li>Ofrecemos orientación y apoyo a los padres</li>
    </ul>

    <h2>Preparación para el futuro</h2>
    <p>La educación primaria en el <strong>Colegio Santa María Laura</strong> prepara a nuestros estudiantes para:</p>

    <ul>
      <li>Continuar exitosamente en la educación secundaria</li>
      <li>Desarrollar habilidades de aprendizaje autónomo</li>
      <li>Adquirir competencias para la vida</li>
      <li>Formar una base sólida de valores y principios</li>
    </ul>

    <h2>Compromiso con la excelencia</h2>
    <p>El <strong>Día de la Educación Primaria</strong> refuerza nuestro compromiso de brindar una educación primaria de excelencia. En el <strong>Colegio Santa María Laura</strong>, continuaremos trabajando para que nuestros estudiantes de primaria reciban la mejor formación posible, estableciendo bases sólidas que les permitan alcanzar su máximo potencial y convertirse en ciudadanos responsables y comprometidos con el bien común.</p>
    `,
    galeria: [
      {
        src: '/assets/educacion-diferenciada/cabecera.webp',
        ancho: 1900,
        alto: 1048,
        alt: 'Un niño vestido de mariachi canta junto a sus compañeros',
      },
      {
        src: '/assets/formacion-de-valores/teclado.webp',
        ancho: 1100,
        alto: 860,
        alt: 'Una estudiante toca el teclado',
        encuadre: '50% 70%',
      },
      {
        src: '/assets/blog/noticias/primaria-personajes.webp',
        ancho: 1500,
        alto: 1000,
        alt: 'Personajes disfrazados animan la celebración',
      },
    ],
  },
  'dia-internacional-violencia-acoso-escolar': {
    contenido: `
    <p>El <strong>primer jueves de noviembre</strong> se conmemora el <strong>Día Internacional contra la Violencia y el Acoso Escolar</strong>, una fecha establecida por la UNESCO para sensibilizar sobre la importancia de prevenir y erradicar todas las formas de violencia y acoso en los entornos educativos. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a reflexionar sobre nuestro compromiso continuo de crear ambientes seguros, respetuosos e inclusivos donde todos nuestros estudiantes puedan desarrollarse plenamente.</p>

    <h2>El problema de la violencia y el acoso escolar</h2>
    <p>La violencia y el acoso escolar son problemas que afectan a millones de estudiantes en todo el mundo. Estas conductas pueden manifestarse de diversas formas:</p>

    <ul>
      <li><strong>Acoso físico:</strong> Agresiones físicas, golpes, empujones</li>
      <li><strong>Acoso verbal:</strong> Insultos, burlas, apodos ofensivos, amenazas</li>
      <li><strong>Acoso social:</strong> Exclusión, aislamiento, difusión de rumores</li>
      <li><strong>Ciberacoso:</strong> Acoso a través de redes sociales, mensajes ofensivos, difusión de contenido sin consentimiento</li>
      <li><strong>Acoso por discriminación:</strong> Basado en género, raza, religión, orientación sexual, discapacidad, etc.</li>
    </ul>

    <h2>Nuestro compromiso con la convivencia escolar</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, estamos comprometidos con la creación de un ambiente escolar seguro y respetuoso. Nuestro enfoque se basa en:</p>

    <h3>Prevención</h3>
    <ul>
      <li>Programas de formación en valores y respeto mutuo</li>
      <li>Talleres sobre convivencia escolar y resolución pacífica de conflictos</li>
      <li>Actividades que promueven la empatía y el respeto a la diversidad</li>
      <li>Formación continua de docentes en detección y prevención del acoso</li>
    </ul>

    <h3>Detección temprana</h3>
    <ul>
      <li>Protocolos claros para identificar situaciones de acoso o violencia</li>
      <li>Canales de comunicación abiertos para que estudiantes y familias reporten situaciones</li>
      <li>Observación constante del ambiente escolar por parte de docentes y personal</li>
      <li>Espacios de confianza donde los estudiantes se sientan seguros para hablar</li>
    </ul>

    <h3>Intervención efectiva</h3>
    <ul>
      <li>Protocolos de actuación inmediata ante situaciones de acoso</li>
      <li>Acompañamiento a estudiantes afectados y sus familias</li>
      <li>Medidas educativas y formativas para estudiantes involucrados</li>
      <li>Seguimiento continuo para asegurar la resolución del conflicto</li>
    </ul>

    <h2>Actividades de conmemoración</h2>
    <p>Para conmemorar este día tan importante, realizamos diversas actividades:</p>

    <h3>Talleres y charlas</h3>
    <ul>
      <li>Talleres sobre reconocimiento y prevención del acoso escolar</li>
      <li>Charlas sobre el impacto de la violencia en el desarrollo de los estudiantes</li>
      <li>Actividades que promueven la empatía y el respeto mutuo</li>
      <li>Formación sobre el uso responsable de las redes sociales</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Creación de murales sobre convivencia escolar</li>
      <li>Presentaciones teatrales que abordan el tema del acoso</li>
      <li>Concursos de carteles y mensajes positivos</li>
      <li>Actividades que promueven la inclusión y el respeto</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La conmemoración de este día nos permite fortalecer valores fundamentales:</p>

    <ul>
      <li><strong>Respeto:</strong> Respeto a la dignidad de todas las personas</li>
      <li><strong>Empatía:</strong> Capacidad de ponerse en el lugar del otro</li>
      <li><strong>Tolerancia:</strong> Aceptación y respeto a la diversidad</li>
      <li><strong>Responsabilidad:</strong> Reconocer nuestro papel en la construcción de un ambiente seguro</li>
      <li><strong>Solidaridad:</strong> Apoyar a quienes pueden estar siendo afectados</li>
    </ul>

    <h2>El papel de la comunidad educativa</h2>
    <p>Todos los miembros de nuestra comunidad educativa tienen un papel importante:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Ser respetuosos, inclusivos y reportar situaciones de acoso</li>
      <li><strong>Docentes:</strong> Crear ambientes seguros, detectar situaciones y actuar oportunamente</li>
      <li><strong>Padres de familia:</strong> Educar en valores, estar atentos y comunicarse con el colegio</li>
      <li><strong>Directivos:</strong> Establecer políticas claras y asegurar su implementación</li>
    </ul>

    <h2>Impacto en el aprendizaje</h2>
    <p>Un ambiente libre de violencia y acoso es fundamental para el aprendizaje:</p>

    <ul>
      <li>Los estudiantes aprenden mejor cuando se sienten seguros y respetados</li>
      <li>La confianza y el bienestar emocional son bases del aprendizaje efectivo</li>
      <li>Un ambiente positivo promueve la participación y el desarrollo de competencias</li>
      <li>La convivencia pacífica permite que todos los estudiantes alcancen su potencial</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>El <strong>Día Internacional contra la Violencia y el Acoso Escolar</strong> refuerza nuestro compromiso continuo de crear y mantener un ambiente escolar seguro, respetuoso e inclusivo. En el <strong>Colegio Santa María Laura</strong>, trabajamos cada día para prevenir, detectar y erradicar cualquier forma de violencia o acoso, asegurando que todos nuestros estudiantes puedan desarrollarse en un ambiente que promueva su bienestar integral y su aprendizaje.</p>

    <p>Continuaremos fortaleciendo nuestras políticas y prácticas de convivencia escolar, porque creemos firmemente que solo en un ambiente seguro y respetuoso nuestros estudiantes pueden alcanzar su máximo potencial y desarrollar todas sus capacidades.</p>
    `,
  },
  'aniversario-151-abancay': {
    contenido: `
    <p>El <strong>3 de noviembre</strong> celebramos con gran orgullo y alegría el <strong>151 aniversario</strong> de nuestra querida ciudad de <strong>Abancay</strong>, capital de la región Apurímac. En el <strong>Colegio Santa María Laura</strong>, esta fecha tiene un significado especial, ya que nos permite honrar la historia, cultura y tradiciones de la ciudad que nos acoge y que es parte fundamental de nuestra identidad institucional.</p>

    <h2>La historia de Abancay</h2>
    <p>Abancay fue fundada el <strong>3 de noviembre de 1873</strong>, durante el gobierno del presidente Manuel Pardo. La ciudad se encuentra en un valle privilegiado, rodeada de montañas y bañada por el río Pachachaca. Su nombre proviene del quechua "Abanccay", que significa "tierra de azucenas", haciendo referencia a las flores que crecían en la zona.</p>

    <h2>Actividades de celebración</h2>
    <p>Para celebrar este aniversario tan importante, nuestra comunidad educativa participó en diversas actividades:</p>

    <h3>Actividades históricas y culturales</h3>
    <ul>
      <li>Investigaciones sobre la historia de Abancay y su fundación</li>
      <li>Estudios sobre los personajes ilustres de nuestra ciudad</li>
      <li>Análisis de la evolución urbana y social de Abancay</li>
      <li>Reflexiones sobre la identidad cultural abanquina</li>
    </ul>

    <h3>Expresiones artísticas</h3>
    <ul>
      <li>Creación de murales que representan la historia y cultura de Abancay</li>
      <li>Presentaciones de danzas tradicionales de Apurímac</li>
      <li>Recitales de poesía sobre nuestra ciudad</li>
      <li>Exposiciones de trabajos artísticos inspirados en Abancay</li>
    </ul>

    <h3>Participación cívica</h3>
    <ul>
      <li>Participación en desfiles y actividades cívicas de la ciudad</li>
      <li>Presentaciones escolares en eventos municipales</li>
      <li>Actividades de limpieza y embellecimiento de espacios públicos</li>
      <li>Proyectos de servicio a la comunidad abanquina</li>
    </ul>

    <h2>La identidad abanquina</h2>
    <p>Abancay se caracteriza por su rica identidad cultural que combina:</p>

    <ul>
      <li><strong>Tradiciones andinas:</strong> Costumbres y tradiciones que se remontan a épocas prehispánicas</li>
      <li><strong>Herencia colonial:</strong> Influencias de la época colonial que se reflejan en la arquitectura y cultura</li>
      <li><strong>Diversidad cultural:</strong> Una ciudad que acoge diversas expresiones culturales</li>
      <li><strong>Valores comunitarios:</strong> El sentido de comunidad y solidaridad que caracteriza a los abanquinos</li>
    </ul>

    <h2>Nuestro vínculo con Abancay</h2>
    <p>El <strong>Colegio Santa María Laura</strong> tiene un vínculo profundo con Abancay:</p>

    <ul>
      <li>Somos parte de la comunidad abanquina desde hace más de 30 años</li>
      <li>Formamos estudiantes que contribuyen al desarrollo de nuestra ciudad</li>
      <li>Participamos activamente en la vida cultural y social de Abancay</li>
      <li>Nos sentimos orgullosos de ser parte de esta ciudad y de contribuir a su crecimiento</li>
    </ul>

    <h2>Personajes ilustres de Abancay</h2>
    <p>Durante las actividades, nuestros estudiantes conocieron a algunos de los personajes ilustres de Abancay:</p>

    <ul>
      <li>Héroes y líderes que han contribuido al desarrollo de la ciudad</li>
      <li>Artistas y escritores que han enriquecido la cultura abanquina</li>
      <li>Educadores que han formado generaciones de abanquinos</li>
      <li>Ciudadanos que han trabajado por el bienestar de la comunidad</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La celebración del aniversario de Abancay nos permite fortalecer valores importantes:</p>

    <ul>
      <li><strong>Identidad:</strong> Sentido de pertenencia a nuestra ciudad y región</li>
      <li><strong>Orgullo:</strong> Orgullo por nuestra historia y cultura</li>
      <li><strong>Compromiso:</strong> Compromiso con el desarrollo de nuestra ciudad</li>
      <li><strong>Respeto:</strong> Respeto a las tradiciones y costumbres locales</li>
      <li><strong>Responsabilidad:</strong> Responsabilidad de contribuir positivamente a nuestra comunidad</li>
    </ul>

    <h2>El futuro de Abancay</h2>
    <p>Al celebrar el aniversario de Abancay, también reflexionamos sobre su futuro:</p>

    <ul>
      <li>La importancia de preservar nuestra identidad cultural</li>
      <li>La necesidad de promover el desarrollo sostenible</li>
      <li>El valor de la educación para el progreso de la ciudad</li>
      <li>El papel de los jóvenes en la construcción del futuro de Abancay</li>
    </ul>

    <h2>Compromiso con nuestra ciudad</h2>
    <p>El <strong>151 aniversario de Abancay</strong> refuerza nuestro compromiso de seguir siendo una institución educativa que contribuye al desarrollo de nuestra querida ciudad. En el <strong>Colegio Santa María Laura</strong>, continuaremos formando estudiantes que se sientan orgullosos de ser abanquinos, que conozcan y valoren su historia y cultura, y que estén comprometidos con el bienestar y desarrollo de Abancay.</p>

    <p>¡Feliz 151 aniversario, querida ciudad de Abancay! Que sigas creciendo y prosperando, y que sigamos siendo parte de tu historia y de tu futuro.</p>
    `,
  },
  'importancia-comer-familia': {
    contenido: `
    <p>En el <strong>Colegio Santa María Laura</strong>, reconocemos que la familia es el primer y más importante espacio educativo. Por ello, reflexionamos sobre la <strong>importancia de comer en familia</strong>, una práctica que, aunque simple, tiene un impacto profundo en el desarrollo integral de nuestros estudiantes y en el fortalecimiento de los vínculos familiares.</p>

    <h2>El valor de las comidas familiares</h2>
    <p>Compartir las comidas en familia es mucho más que simplemente alimentarse juntos. Es un momento especial que ofrece múltiples beneficios:</p>

    <h3>Fortalecimiento de vínculos afectivos</h3>
    <ul>
      <li>Las comidas familiares crean espacios de encuentro y comunicación</li>
      <li>Permiten que los miembros de la familia se conozcan mejor</li>
      <li>Fortalecen el sentido de pertenencia y unidad familiar</li>
      <li>Crean recuerdos positivos que perduran toda la vida</li>
    </ul>

    <h3>Transmisión de valores</h3>
    <ul>
      <li>Es un momento ideal para enseñar valores como el respeto, la gratitud y la generosidad</li>
      <li>Se transmiten tradiciones familiares y culturales</li>
      <li>Se modelan comportamientos positivos y buenos modales</li>
      <li>Se fomenta el trabajo en equipo al preparar y servir la comida</li>
    </ul>

    <h3>Desarrollo de habilidades sociales</h3>
    <ul>
      <li>Los niños aprenden a conversar y escuchar</li>
      <li>Desarrollan habilidades de comunicación</li>
      <li>Aprenden a compartir y a esperar su turno</li>
      <li>Practican la empatía y el respeto por los demás</li>
    </ul>

    <h2>Beneficios para el desarrollo de los niños</h2>
    <p>Numerosos estudios han demostrado que las comidas familiares regulares tienen beneficios significativos para el desarrollo de los niños:</p>

    <h3>Desarrollo académico</h3>
    <ul>
      <li>Los niños que comen regularmente en familia tienen mejor rendimiento académico</li>
      <li>Desarrollan mejor vocabulario y habilidades de comunicación</li>
      <li>Mejoran su capacidad de atención y concentración</li>
    </ul>

    <h3>Bienestar emocional</h3>
    <ul>
      <li>Mayor autoestima y confianza</li>
      <li>Menor riesgo de depresión y ansiedad</li>
      <li>Mejor manejo del estrés</li>
      <li>Mayor sentido de seguridad y estabilidad</li>
    </ul>

    <h3>Hábitos saludables</h3>
    <ul>
      <li>Mejor alimentación y nutrición</li>
      <li>Menor riesgo de trastornos alimentarios</li>
      <li>Desarrollo de hábitos alimentarios saludables</li>
      <li>Mayor conocimiento sobre nutrición</li>
    </ul>

    <h3>Prevención de conductas de riesgo</h3>
    <ul>
      <li>Menor probabilidad de consumo de alcohol y drogas</li>
      <li>Menor riesgo de conductas delictivas</li>
      <li>Mejor toma de decisiones</li>
    </ul>

    <h2>Cómo hacer de las comidas familiares un momento especial</h2>
    <p>Para aprovechar al máximo las comidas familiares, es importante:</p>

    <h3>Establecer rutinas</h3>
    <ul>
      <li>Intentar comer juntos al menos una vez al día</li>
      <li>Establecer horarios regulares para las comidas</li>
      <li>Hacer de las comidas familiares una prioridad</li>
    </ul>

    <h3>Crear un ambiente positivo</h3>
    <ul>
      <li>Evitar discusiones o temas conflictivos durante las comidas</li>
      <li>Mantener un ambiente relajado y agradable</li>
      <li>Apagar dispositivos electrónicos para evitar distracciones</li>
      <li>Enfocarse en la conversación y el disfrute del momento</li>
    </ul>

    <h3>Involucrar a todos</h3>
    <ul>
      <li>Involucrar a los niños en la preparación de las comidas</li>
      <li>Asignar tareas apropiadas para cada edad</li>
      <li>Hacer que todos se sientan parte del proceso</li>
    </ul>

    <h3>Fomentar la comunicación</h3>
    <ul>
      <li>Hacer preguntas abiertas que inviten a la conversación</li>
      <li>Escuchar activamente lo que cada miembro tiene que decir</li>
      <li>Compartir experiencias del día</li>
      <li>Celebrar logros y apoyar en dificultades</li>
    </ul>

    <h2>Desafíos y soluciones</h2>
    <p>Reconocemos que en la vida moderna puede ser difícil encontrar tiempo para comer en familia. Algunas soluciones prácticas incluyen:</p>

    <ul>
      <li><strong>Planificación:</strong> Planificar las comidas con anticipación</li>
      <li><strong>Flexibilidad:</strong> Adaptar los horarios cuando sea necesario</li>
      <li><strong>Calidad sobre cantidad:</strong> Aunque no sea todos los días, hacer que cada comida familiar sea significativa</li>
      <li><strong>Otras comidas:</strong> Si la cena no es posible, intentar desayunar o almorzar juntos</li>
    </ul>

    <h2>El papel del colegio</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, apoyamos a las familias en este importante aspecto:</p>

    <ul>
      <li>Orientamos a los padres sobre la importancia de las comidas familiares</li>
      <li>Compartimos estrategias para hacer de las comidas un momento especial</li>
      <li>Reconocemos que la educación se extiende más allá del aula</li>
      <li>Valoramos el trabajo que las familias hacen en casa</li>
    </ul>

    <h2>Compromiso con la formación familiar</h2>
    <p>La reflexión sobre la <strong>importancia de comer en familia</strong> forma parte de nuestro compromiso de apoyar a las familias en la formación integral de sus hijos. En el <strong>Colegio Santa María Laura</strong>, creemos que la educación es una tarea compartida entre la familia y el colegio, y que momentos simples como las comidas familiares tienen un impacto profundo en el desarrollo de nuestros estudiantes.</p>

    <p>Invitamos a todas las familias a hacer de las comidas familiares un momento especial, un tiempo para fortalecer vínculos, transmitir valores y crear recuerdos que perdurarán toda la vida.</p>
    `,
  },
  'dia-todos-santos': {
    contenido: `
    <p>El <strong>1 de noviembre</strong> celebramos el <strong>Día de Todos los Santos</strong>, una fecha especial en el calendario católico que nos invita a recordar y honrar a nuestros seres queridos que han partido, así como a todos los santos que han vivido una vida ejemplar. En el <strong>Colegio Santa María Laura</strong>, esta celebración nos permite reflexionar sobre la vida, la memoria, los valores que nos legaron nuestros antepasados y la importancia de mantener viva su herencia.</p>

    <h2>El significado del Día de Todos los Santos</h2>
    <p>El <strong>Día de Todos los Santos</strong> es una celebración que tiene profundas raíces en la tradición católica. Es un día para honrar no solo a los santos canonizados, sino también a todas las personas que han vivido una vida de fe, amor y servicio, y que ahora están en la presencia de Dios.</p>

    <h2>Actividades de celebración</h2>
    <p>En nuestro colegio, conmemoramos esta fecha con diversas actividades que nos permiten reflexionar y honrar la memoria:</p>

    <h3>Actividades religiosas</h3>
    <ul>
      <li>Misa especial en honor a Todos los Santos</li>
      <li>Oración comunitaria por nuestros seres queridos difuntos</li>
      <li>Reflexiones sobre la vida eterna y la comunión de los santos</li>
      <li>Actividades de formación religiosa sobre el significado de la santidad</li>
    </ul>

    <h3>Actividades de memoria</h3>
    <ul>
      <li>Espacios para que los estudiantes compartan recuerdos de sus seres queridos</li>
      <li>Creación de álbumes o murales conmemorativos</li>
      <li>Reflexiones sobre los valores y enseñanzas que recibimos de nuestros antepasados</li>
      <li>Actividades que promueven la gratitud por la vida y el legado de otros</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Creación de trabajos artísticos que honran la memoria</li>
      <li>Presentaciones sobre la vida de santos y personas ejemplares</li>
      <li>Actividades que expresan la esperanza y la fe en la vida eterna</li>
    </ul>

    <h2>Valores que reflexionamos</h2>
    <p>El <strong>Día de Todos los Santos</strong> nos invita a reflexionar sobre valores fundamentales:</p>

    <ul>
      <li><strong>Memoria:</strong> La importancia de recordar y honrar a quienes nos precedieron</li>
      <li><strong>Gratitud:</strong> Agradecer por la vida y el legado de nuestros seres queridos</li>
      <li><strong>Ejemplo:</strong> Aprender de las vidas ejemplares de santos y personas buenas</li>
      <li><strong>Esperanza:</strong> La fe en la vida eterna y la resurrección</li>
      <li><strong>Amor:</strong> El amor que trasciende la muerte y nos une con nuestros seres queridos</li>
    </ul>

    <h2>El legado de nuestros antepasados</h2>
    <p>Esta celebración nos invita a reflexionar sobre el legado que recibimos:</p>

    <ul>
      <li><strong>Valores:</strong> Los valores y principios que nos transmitieron</li>
      <li><strong>Tradiciones:</strong> Las tradiciones familiares y culturales que mantienen viva su memoria</li>
      <li><strong>Enseñanzas:</strong> Las lecciones de vida que nos dejaron</li>
      <li><strong>Amor:</strong> El amor incondicional que nos dieron</li>
    </ul>

    <h2>Formación en valores</h2>
    <p>La celebración del <strong>Día de Todos los Santos</strong> nos permite formar en valores importantes:</p>

    <ul>
      <li>Enseñar a los estudiantes a valorar la vida y la memoria</li>
      <li>Promover la gratitud y el reconocimiento</li>
      <li>Fortalecer la fe y la esperanza</li>
      <li>Desarrollar el sentido de continuidad y legado</li>
    </ul>

    <h2>Santos y personas ejemplares</h2>
    <p>Durante las actividades, nuestros estudiantes conocen sobre:</p>

    <ul>
      <li>Santos que son modelos de vida cristiana</li>
      <li>Personas que han vivido vidas de servicio y amor</li>
      <li>Ejemplos de santidad en la vida cotidiana</li>
      <li>La llamada universal a la santidad</li>
    </ul>

    <h2>La tradición en nuestra región</h2>
    <p>En Apurímac y Abancay, el <strong>Día de Todos los Santos</strong> tiene un significado especial:</p>

    <ul>
      <li>Es una fecha que une a las familias en la memoria</li>
      <li>Se visitan los cementerios para honrar a los difuntos</li>
      <li>Se comparten comidas y momentos familiares</li>
      <li>Se mantienen vivas las tradiciones culturales</li>
    </ul>

    <h2>Impacto en la formación</h2>
    <p>La celebración de esta fecha tiene un impacto positivo en la formación de nuestros estudiantes:</p>

    <ul>
      <li>Desarrolla el sentido de memoria y continuidad</li>
      <li>Fortalece los valores familiares y culturales</li>
      <li>Promueve la reflexión sobre la vida y su significado</li>
      <li>Fomenta la gratitud y el reconocimiento</li>
    </ul>

    <h2>Compromiso con la tradición y la fe</h2>
    <p>El <strong>Día de Todos los Santos</strong> refuerza nuestro compromiso de formar estudiantes que valoren la memoria, la tradición y la fe. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo celebraciones que honren a nuestros seres queridos y que fortalezcan los valores que fundamentan nuestra identidad católica y nuestra cultura.</p>

    <p>Que esta celebración nos recuerde la importancia de vivir una vida de valores, de servicio y de amor, para que algún día también seamos recordados como personas que contribuyeron positivamente a la vida de otros.</p>
    `,
  },
  'serenata-laureana': {
    contenido: `
    <p>La <strong>Serenata Laureana</strong> fue una noche extraordinaria que llenó nuestro colegio de música, arte y tradición. Este evento especial reunió a toda nuestra comunidad educativa para celebrar el talento artístico de nuestros estudiantes y disfrutar de una velada llena de emociones, creatividad y expresión cultural.</p>

    <h2>El significado de la Serenata Laureana</h2>
    <p>La <strong>Serenata Laureana</strong> es un evento cultural que forma parte de nuestras tradiciones institucionales. Es un espacio donde nuestros estudiantes tienen la oportunidad de expresar su creatividad, demostrar sus talentos artísticos y compartir con la comunidad educativa momentos de belleza, inspiración y alegría.</p>

    <h2>Presentaciones musicales</h2>
    <p>La música fue el corazón de nuestra serenata, con diversas presentaciones que deleitaron a todos los asistentes:</p>

    <h3>Interpretaciones vocales</h3>
    <ul>
      <li>Solos y dúos de estudiantes que demostraron su talento vocal</li>
      <li>Interpretaciones de canciones tradicionales y contemporáneas</li>
      <li>Presentaciones del coro estudiantil</li>
      <li>Actuaciones que combinaron canto y expresión artística</li>
    </ul>

    <h3>Interpretaciones instrumentales</h3>
    <ul>
      <li>Presentaciones de estudiantes que tocan diversos instrumentos</li>
      <li>Interpretaciones de música clásica y popular</li>
      <li>Actuaciones en grupo que demostraron trabajo en equipo</li>
      <li>Momentos que mostraron la dedicación y práctica de nuestros estudiantes</li>
    </ul>

    <h2>Expresiones artísticas</h2>
    <p>Además de la música, la serenata incluyó diversas expresiones artísticas:</p>

    <h3>Danzas tradicionales</h3>
    <ul>
      <li>Presentaciones de danzas típicas de Apurímac y el Perú</li>
      <li>Interpretaciones que honraron nuestra cultura y tradiciones</li>
      <li>Coreografías que combinaron tradición y creatividad</li>
      <li>Momentos que mostraron el orgullo por nuestra identidad cultural</li>
    </ul>

    <h3>Danzas contemporáneas</h3>
    <ul>
      <li>Presentaciones de danza moderna y contemporánea</li>
      <li>Coreografías creativas desarrolladas por nuestros estudiantes</li>
      <li>Expresiones artísticas que reflejaron la juventud y vitalidad</li>
    </ul>

    <h3>Teatro y declamación</h3>
    <ul>
      <li>Presentaciones teatrales cortas</li>
      <li>Declamaciones de poesía</li>
      <li>Interpretaciones dramáticas que demostraron habilidades actoriales</li>
    </ul>

    <h2>Participación de la comunidad</h2>
    <p>La <strong>Serenata Laureana</strong> fue un evento que involucró a toda nuestra comunidad:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Protagonistas principales, demostrando sus talentos con entusiasmo y dedicación</li>
      <li><strong>Docentes:</strong> Guiando y apoyando a los estudiantes en sus presentaciones</li>
      <li><strong>Padres de familia:</strong> Asistiendo y celebrando los logros de sus hijos</li>
      <li><strong>Directivos:</strong> Reconociendo el esfuerzo y talento de nuestros estudiantes</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La <strong>Serenata Laureana</strong> promueve valores importantes:</p>

    <ul>
      <li><strong>Creatividad:</strong> Fomenta la expresión creativa y artística</li>
      <li><strong>Dedicación:</strong> Requiere esfuerzo, práctica y compromiso</li>
      <li><strong>Confianza:</strong> Desarrolla la autoestima y confianza en uno mismo</li>
      <li><strong>Trabajo en equipo:</strong> Muchas presentaciones requieren colaboración</li>
      <li><strong>Respeto:</strong> Enseña a respetar y valorar el talento de otros</li>
      <li><strong>Identidad cultural:</strong> Fortalece el sentido de pertenencia y orgullo cultural</li>
    </ul>

    <h2>Desarrollo de talentos</h2>
    <p>Eventos como la <strong>Serenata Laureana</strong> son fundamentales para:</p>

    <ul>
      <li>Identificar y desarrollar los talentos artísticos de nuestros estudiantes</li>
      <li>Proporcionar espacios de expresión y creatividad</li>
      <li>Fomentar el amor por las artes y la cultura</li>
      <li>Desarrollar habilidades de presentación y expresión pública</li>
    </ul>

    <h2>Impacto en la formación integral</h2>
    <p>La participación en eventos artísticos como la serenata tiene un impacto positivo en la formación integral:</p>

    <ul>
      <li>Desarrolla la inteligencia emocional y la expresión</li>
      <li>Fomenta la disciplina y la dedicación</li>
      <li>Mejora la autoestima y confianza</li>
      <li>Desarrolla habilidades sociales y de comunicación</li>
      <li>Promueve el equilibrio entre lo académico y lo artístico</li>
    </ul>

    <h2>Momentos destacados</h2>
    <p>La serenata estuvo llena de momentos memorables:</p>

    <ul>
      <li>Presentaciones que emocionaron a toda la audiencia</li>
      <li>Momentos de reconocimiento a estudiantes destacados</li>
      <li>Expresiones de orgullo y alegría de padres y familiares</li>
      <li>Celebración del talento y esfuerzo de toda la comunidad</li>
    </ul>

    <h2>Compromiso con las artes</h2>
    <p>La <strong>Serenata Laureana</strong> refleja nuestro compromiso de promover las artes y la cultura como parte fundamental de la formación integral. En el <strong>Colegio Santa María Laura</strong>, creemos que la educación artística es esencial para el desarrollo completo de nuestros estudiantes, y continuaremos creando espacios como este donde puedan expresar su creatividad y desarrollar sus talentos.</p>

    <p>Continuaremos realizando eventos culturales que celebren el arte, la música y la tradición, porque sabemos que estos momentos no solo enriquecen la vida escolar, sino que también contribuyen a formar personas más completas, sensibles y creativas.</p>
    `,
    galeria: [
      {
        src: '/assets/formacion-de-familia/serenata.webp',
        ancho: 1700,
        alto: 1050,
        alt: 'Danza con polleras y blusas de colores ante las familias',
      },
      {
        src: '/assets/blog/noticias/serenata-danza.webp',
        ancho: 1500,
        alto: 971,
        alt: 'Bailarines con máscara, sombrero y banda roja',
      },
      {
        src: '/assets/blog/noticias/serenata-mascaras.webp',
        ancho: 1500,
        alto: 991,
        alt: 'Danzantes con máscaras y trajes brillantes',
      },
      {
        src: '/assets/infraestructura/losa.webp',
        ancho: 1660,
        alto: 1030,
        alt: 'El patio del colegio lleno de público durante la serenata',
      },
    ],
  },
  'aniversario-32-colegio-21-octubre-2025': {
    contenido: `
    <p>El <strong>21 de octubre de 2025</strong> celebramos con inmensa alegría y orgullo el <strong>32 aniversario</strong> de nuestro querido <strong>Colegio Santa María Laura</strong>. Tres décadas de historia, crecimiento y compromiso con la excelencia educativa nos llenan de gratitud y nos motivan a continuar nuestro camino de formación integral de estudiantes que transforman nuestra comunidad y nuestro país.</p>

    <h2>Nuestra historia</h2>
    <p>El <strong>Colegio Santa María Laura</strong> fue fundado el <strong>21 de octubre de 1993</strong>, año en que Abancay cumplía 119 años de fundación. Nacimos como iniciativa de un grupo de personalidades y profesores de Abancay, bajo la promoción de la <strong>Asociación Civil Laura de Santa Catalina</strong>, con el propósito de brindar una educación de calidad fundamentada en valores cristianos y en la Pedagogía del Amor de la Madre Laura Montoya Upegui.</p>

    <h2>32 años de crecimiento</h2>
    <p>A lo largo de estos 32 años, hemos experimentado un crecimiento constante:</p>

    <h3>Crecimiento institucional</h3>
    <ul>
      <li>De un solo nivel inicial a una institución educativa completa con Inicial, Primaria y Secundaria</li>
      <li>Expansión de nuestra infraestructura y recursos educativos</li>
      <li>Desarrollo de programas y metodologías innovadoras</li>
      <li>Fortalecimiento de nuestra identidad y misión educativa</li>
    </ul>

    <h3>Crecimiento en calidad</h3>
    <ul>
      <li>Mejora continua de nuestros procesos educativos</li>
      <li>Capacitación permanente de nuestro cuerpo docente</li>
      <li>Actualización de metodologías y recursos pedagógicos</li>
      <li>Compromiso constante con la excelencia académica</li>
    </ul>

    <h2>Nuestra misión</h2>
    <p>A lo largo de estos 32 años, hemos mantenido firme nuestra misión de:</p>

    <ul>
      <li>Brindar una educación personalizada e integral</li>
      <li>Formar estudiantes íntegros, responsables y comprometidos</li>
      <li>Promover valores cristianos y humanos fundamentales</li>
      <li>Contribuir al desarrollo de nuestra comunidad y país</li>
    </ul>

    <h2>Actividades de celebración</h2>
    <p>Para celebrar este aniversario tan especial, realizamos diversas actividades:</p>

    <h3>Actividades cívicas y culturales</h3>
    <ul>
      <li>Ceremonia especial de aniversario con toda la comunidad educativa</li>
      <li>Presentaciones artísticas y culturales de nuestros estudiantes</li>
      <li>Homenajes a fundadores, ex directivos y personal destacado</li>
      <li>Reconocimientos a estudiantes, docentes y personal que han destacado</li>
    </ul>

    <h3>Actividades de reflexión</h3>
    <ul>
      <li>Reflexiones sobre nuestra historia y logros</li>
      <li>Proyecciones sobre nuestro futuro y visión</li>
      <li>Espacios de agradecimiento y reconocimiento</li>
      <li>Momentos de unión y celebración comunitaria</li>
    </ul>

    <h3>Actividades de servicio</h3>
    <ul>
      <li>Proyectos de servicio a la comunidad</li>
      <li>Actividades solidarias que reflejan nuestros valores</li>
      <li>Iniciativas que demuestran nuestro compromiso social</li>
    </ul>

    <h2>Logros y reconocimientos</h2>
    <p>A lo largo de estos 32 años, hemos alcanzado importantes logros:</p>

    <ul>
      <li>Formación de miles de estudiantes que han contribuido positivamente a la sociedad</li>
      <li>Reconocimiento como institución educativa de calidad en Abancay y Apurímac</li>
      <li>Desarrollo de programas innovadores que han impactado positivamente en el aprendizaje</li>
      <li>Fortalecimiento de nuestra identidad y valores institucionales</li>
      <li>Construcción de una comunidad educativa unida y comprometida</li>
    </ul>

    <h2>Nuestros valores</h2>
    <p>Durante estos 32 años, hemos mantenido firmes nuestros valores fundamentales:</p>

    <ul>
      <li><strong>Excelencia:</strong> Compromiso con la calidad en todo lo que hacemos</li>
      <li><strong>Integridad:</strong> Actuar con honestidad, transparencia y coherencia</li>
      <li><strong>Respeto:</strong> Valorar la dignidad de cada persona</li>
      <li><strong>Responsabilidad:</strong> Asumir compromisos y cumplirlos</li>
      <li><strong>Solidaridad:</strong> Compartir y apoyar a quienes más lo necesitan</li>
      <li><strong>Fe:</strong> Fundamentar nuestra acción en valores cristianos</li>
    </ul>

    <h2>Agradecimientos</h2>
    <p>En este aniversario, queremos expresar nuestro agradecimiento a:</p>

    <ul>
      <li><strong>Fundadores:</strong> Por su visión y dedicación al crear nuestra institución</li>
      <li><strong>Exdirectivos y personal:</strong> Por su contribución al crecimiento del colegio</li>
      <li><strong>Docentes:</strong> Por su compromiso diario con la formación de nuestros estudiantes</li>
      <li><strong>Estudiantes:</strong> Por ser el corazón y la razón de ser de nuestra institución</li>
      <li><strong>Padres de familia:</strong> Por confiar en nosotros y ser nuestros aliados en la educación</li>
      <li><strong>Comunidad de Abancay:</strong> Por acogernos y permitirnos ser parte de su desarrollo</li>
    </ul>

    <h2>Nuestra visión de futuro</h2>
    <p>Mirando hacia el futuro, nos comprometemos a:</p>

    <ul>
      <li>Seguir mejorando continuamente la calidad de nuestra educación</li>
      <li>Mantenernos actualizados con las mejores prácticas educativas</li>
      <li>Fortalecer nuestra formación en valores y competencias</li>
      <li>Contribuir cada vez más al desarrollo de nuestra comunidad</li>
      <li>Seguir siendo un referente de excelencia educativa en la región</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>El <strong>32 aniversario</strong> del <strong>Colegio Santa María Laura</strong> no es solo una celebración, sino también una renovación de nuestro compromiso. Reafirmamos nuestro propósito de seguir formando estudiantes íntegros, competentes y comprometidos con el bien común, estudiantes que sean agentes de cambio positivo en nuestra sociedad.</p>

    <p>Continuaremos trabajando con dedicación, pasión y compromiso para que los próximos años sean aún mejores, y para que el <strong>Colegio Santa María Laura</strong> siga siendo un lugar donde se forman líderes con valores, ciudadanos responsables y personas que transforman el mundo.</p>

    <p>¡Feliz 32 aniversario, querido Colegio Santa María Laura! Que sigamos creciendo, mejorando y formando estudiantes que hagan la diferencia.</p>
    `,
  },
  'dia-mundial-salud-mental': {
    contenido: `
    <p>El <strong>10 de octubre</strong> se conmemora el <strong>Día Mundial de la Salud Mental</strong>, una fecha establecida por la Organización Mundial de la Salud (OMS) para sensibilizar sobre la importancia de la salud mental y movilizar esfuerzos en apoyo de este aspecto fundamental del bienestar humano. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a reflexionar sobre la importancia del bienestar emocional y psicológico de nuestros estudiantes y a reafirmar nuestro compromiso de promover espacios de apoyo, acompañamiento y cuidado integral.</p>

    <h2>La importancia de la salud mental</h2>
    <p>La <strong>salud mental</strong> es un estado de bienestar en el cual una persona puede:</p>

    <ul>
      <li>Realizar sus capacidades y enfrentar las tensiones normales de la vida</li>
      <li>Trabajar de manera productiva y fructífera</li>
      <li>Contribuir a su comunidad</li>
      <li>Mantener relaciones saludables</li>
      <li>Tomar decisiones informadas</li>
    </ul>

    <p>En el contexto escolar, la salud mental es fundamental porque:</p>

    <ul>
      <li>Influye directamente en el aprendizaje y rendimiento académico</li>
      <li>Afecta las relaciones sociales y la convivencia escolar</li>
      <li>Impacta el desarrollo integral de los estudiantes</li>
      <li>Determina la capacidad de enfrentar desafíos y adversidades</li>
    </ul>

    <h2>Nuestro enfoque integral</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, abordamos la salud mental desde un enfoque integral:</p>

    <h3>Prevención</h3>
    <ul>
      <li>Programas de educación emocional y habilidades para la vida</li>
      <li>Actividades que promueven el autoconocimiento y la autoestima</li>
      <li>Talleres sobre manejo del estrés y ansiedad</li>
      <li>Formación en habilidades sociales y resolución de conflictos</li>
    </ul>

    <h3>Detección temprana</h3>
    <ul>
      <li>Observación constante del bienestar de nuestros estudiantes</li>
      <li>Protocolos para identificar señales de alerta</li>
      <li>Comunicación abierta con estudiantes y familias</li>
      <li>Espacios de confianza donde los estudiantes pueden expresarse</li>
    </ul>

    <h3>Intervención y apoyo</h3>
    <ul>
      <li>Acompañamiento psicopedagógico individualizado</li>
      <li>Apoyo emocional y psicológico cuando sea necesario</li>
      <li>Orientación a estudiantes y familias</li>
      <li>Derivación a profesionales especializados cuando se requiera</li>
    </ul>

    <h2>Actividades de conmemoración</h2>
    <p>Para conmemorar este día tan importante, realizamos diversas actividades:</p>

    <h3>Talleres y charlas</h3>
    <ul>
      <li>Talleres sobre reconocimiento y manejo de emociones</li>
      <li>Charlas sobre la importancia de la salud mental</li>
      <li>Actividades de relajación y mindfulness</li>
      <li>Formación sobre estrategias de autocuidado</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Expresiones artísticas que permiten procesar emociones</li>
      <li>Creación de murales sobre bienestar emocional</li>
      <li>Actividades de música y movimiento que promueven el bienestar</li>
    </ul>

    <h3>Espacios de reflexión</h3>
    <ul>
      <li>Momentos de reflexión sobre el bienestar personal</li>
      <li>Actividades que promueven la gratitud y positividad</li>
      <li>Espacios para compartir experiencias y apoyarse mutuamente</li>
    </ul>

    <h2>Factores que promovemos para la salud mental</h2>
    <p>En nuestro colegio, trabajamos para promover factores protectores de la salud mental:</p>

    <ul>
      <li><strong>Ambiente seguro:</strong> Un entorno donde los estudiantes se sienten seguros y protegidos</li>
      <li><strong>Relaciones positivas:</strong> Fomentar relaciones saludables entre estudiantes, docentes y personal</li>
      <li><strong>Sentido de pertenencia:</strong> Hacer que cada estudiante se sienta parte importante de la comunidad</li>
      <li><strong>Reconocimiento:</strong> Valorar los logros y esfuerzos de cada estudiante</li>
      <li><strong>Apoyo:</strong> Proporcionar apoyo cuando los estudiantes lo necesiten</li>
      <li><strong>Autonomía:</strong> Fomentar la independencia y capacidad de tomar decisiones</li>
    </ul>

    <h2>El papel del Área Psicopedagógica</h2>
    <p>Nuestro <strong>Área Psicopedagógica</strong> desempeña un rol fundamental:</p>

    <ul>
      <li>Evaluación y seguimiento del desarrollo emocional de los estudiantes</li>
      <li>Acompañamiento individualizado cuando sea necesario</li>
      <li>Orientación a docentes sobre cómo apoyar a los estudiantes</li>
      <li>Trabajo con familias para fortalecer el apoyo en casa</li>
      <li>Desarrollo de programas de prevención y promoción</li>
    </ul>

    <h2>Señales de alerta</h2>
    <p>Es importante estar atentos a señales que pueden indicar que un estudiante necesita apoyo:</p>

    <ul>
      <li>Cambios significativos en el comportamiento o rendimiento académico</li>
      <li>Aislamiento social o dificultades en las relaciones</li>
      <li>Expresiones de tristeza, ansiedad o preocupación persistentes</li>
      <li>Cambios en los patrones de sueño o alimentación</li>
      <li>Expresiones de desesperanza o pensamientos negativos</li>
    </ul>

    <h2>Estrategias de autocuidado</h2>
    <p>Promovemos estrategias de autocuidado entre nuestros estudiantes:</p>

    <ul>
      <li>Mantenimiento de rutinas saludables de sueño y alimentación</li>
      <li>Práctica regular de actividad física</li>
      <li>Técnicas de relajación y manejo del estrés</li>
      <li>Desarrollo de hobbies e intereses personales</li>
      <li>Mantenimiento de relaciones sociales positivas</li>
      <li>Búsqueda de ayuda cuando sea necesario</li>
    </ul>

    <h2>Involucramiento de la comunidad</h2>
    <p>La promoción de la salud mental es una tarea de toda la comunidad:</p>

    <ul>
      <li><strong>Estudiantes:</strong> Aprenden a cuidar su bienestar emocional y a pedir ayuda</li>
      <li><strong>Docentes:</strong> Están atentos al bienestar de sus estudiantes y proporcionan apoyo</li>
      <li><strong>Padres de familia:</strong> Apoyan el bienestar emocional de sus hijos en casa</li>
      <li><strong>Personal:</strong> Contribuye a crear un ambiente positivo y de apoyo</li>
    </ul>

    <h2>Compromiso continuo</h2>
    <p>El <strong>Día Mundial de la Salud Mental</strong> refuerza nuestro compromiso continuo de promover el bienestar emocional y psicológico de todos nuestros estudiantes. En el <strong>Colegio Santa María Laura</strong>, reconocemos que la salud mental es tan importante como la salud física y académica, y trabajamos cada día para crear un ambiente donde nuestros estudiantes puedan desarrollarse plenamente, sentirse apoyados y alcanzar su máximo potencial.</p>

    <p>Continuaremos fortaleciendo nuestros programas de apoyo, promoviendo estrategias de autocuidado y asegurando que todos nuestros estudiantes tengan acceso al apoyo que necesitan para mantener y mejorar su bienestar mental.</p>
    `,
    galeria: [
      {
        src: '/assets/psicopedagogica/companeros.webp',
        ancho: 1500,
        alto: 1077,
        alt: 'Dos compañeros abrazados dentro del marco con la frase Vive feliz',
      },
      {
        src: '/assets/psicopedagogica/estudiante.webp',
        ancho: 1300,
        alto: 1090,
        alt: 'Un estudiante sonríe dentro del marco de flores',
      },
    ],
  },
  'conmemoracion-combate-angamos': {
    contenido: `
    <p>El <strong>8 de octubre</strong> conmemoramos el <strong>Combate de Angamos</strong>, uno de los episodios más heroicos y trágicos de la Guerra del Pacífico. Esta fecha nos invita a recordar y honrar al <strong>Almirante Miguel Grau Seminario</strong>, conocido como el "Caballero de los Mares", y a todos los héroes navales peruanos que defendieron nuestra patria con honor, valentía y sacrificio supremo. En el <strong>Colegio Santa María Laura</strong>, esta conmemoración nos permite reflexionar sobre valores como el heroísmo, el patriotismo, el honor y el sacrificio por la patria.</p>

    <h2>El contexto histórico</h2>
    <p>El <strong>Combate de Angamos</strong> tuvo lugar el <strong>8 de octubre de 1879</strong>, durante la Guerra del Pacífico. En este enfrentamiento naval, el monitor peruano <strong>Huáscar</strong>, comandado por el Almirante Miguel Grau, enfrentó a una escuadra chilena muy superior en número y poder de fuego. A pesar de la desventaja, el Huáscar luchó con valentía hasta el final, demostrando el heroísmo y el honor que caracterizaron a Miguel Grau y su tripulación.</p>

    <h2>El almirante Miguel Grau</h2>
    <p>El <strong>Almirante Miguel Grau Seminario</strong> es considerado uno de los héroes más grandes de la historia del Perú. Nacido en Piura en 1834, Grau se destacó por:</p>

    <ul>
      <li><strong>Su heroísmo:</strong> Luchó con valentía en numerosos combates navales</li>
      <li><strong>Su honor:</strong> Fue conocido como el "Caballero de los Mares" por su comportamiento caballeroso incluso con el enemigo</li>
      <li><strong>Su liderazgo:</strong> Comandó con excelencia y ganó el respeto de sus subordinados</li>
      <li><strong>Su humanidad:</strong> Trató con humanidad a los prisioneros y respetó las leyes de la guerra</li>
      <li><strong>Su sacrificio:</strong> Dio su vida por la patria en el Combate de Angamos</li>
    </ul>

    <h2>Actividades de conmemoración</h2>
    <p>Para honrar esta fecha histórica, realizamos diversas actividades educativas:</p>

    <h3>Estudios históricos</h3>
    <ul>
      <li>Análisis del contexto histórico de la Guerra del Pacífico</li>
      <li>Estudio del Combate de Angamos y sus consecuencias</li>
      <li>Investigación sobre la vida y obra del Almirante Miguel Grau</li>
      <li>Análisis de las estrategias navales utilizadas</li>
      <li>Reflexión sobre el significado del heroísmo y el sacrificio</li>
    </ul>

    <h3>Actividades artísticas</h3>
    <ul>
      <li>Creación de murales conmemorativos del combate</li>
      <li>Representaciones teatrales sobre la vida de Miguel Grau</li>
      <li>Recitales de poesía patriótica</li>
      <li>Exposiciones de trabajos artísticos inspirados en nuestros héroes navales</li>
    </ul>

    <h3>Actividades cívicas</h3>
    <ul>
      <li>Ceremonias cívicas en honor a nuestros héroes navales</li>
      <li>Minuto de silencio en memoria de los caídos</li>
      <li>Presentaciones sobre la importancia de la Marina de Guerra</li>
    </ul>

    <h2>Valores promovidos</h2>
    <p>La conmemoración del <strong>Combate de Angamos</strong> nos permite reflexionar sobre valores fundamentales:</p>

    <ul>
      <li><strong>Heroísmo:</strong> El valor y la determinación frente a la adversidad</li>
      <li><strong>Patriotismo:</strong> El amor y compromiso con la patria</li>
      <li><strong>Honor:</strong> La integridad y el comportamiento ético incluso en situaciones difíciles</li>
      <li><strong>Sacrificio:</strong> La disposición de dar todo, incluso la vida, por principios superiores</li>
      <li><strong>Liderazgo:</strong> La capacidad de guiar con ejemplo y valentía</li>
      <li><strong>Humanidad:</strong> El respeto y la compasión incluso hacia el enemigo</li>
    </ul>

    <h2>La Marina de Guerra del Perú</h2>
    <p>Durante las actividades, nuestros estudiantes conocen sobre:</p>

    <ul>
      <li>La historia y tradición de la Marina de Guerra del Perú</li>
      <li>Los héroes navales que han defendido nuestra patria</li>
      <li>La importancia de las fuerzas armadas en la defensa nacional</li>
      <li>El papel de la Marina en la historia del Perú</li>
    </ul>

    <h2>El legado de Miguel Grau</h2>
    <p>El <strong>Almirante Miguel Grau</strong> nos dejó un legado invaluable:</p>

    <ul>
      <li><strong>Ejemplo de honor:</strong> Su comportamiento caballeroso es un modelo para todos</li>
      <li><strong>Amor a la patria:</strong> Su sacrificio demuestra el amor profundo por el Perú</li>
      <li><strong>Liderazgo ético:</strong> Su forma de liderar con honor y humanidad</li>
      <li><strong>Valor:</strong> Su valentía frente a situaciones imposibles</li>
    </ul>

    <h2>Reflexión sobre la historia</h2>
    <p>La conmemoración nos invita a reflexionar sobre:</p>

    <ul>
      <li>La importancia de conocer nuestra historia para no repetir errores</li>
      <li>El valor de la paz y la resolución pacífica de conflictos</li>
      <li>La necesidad de honrar a quienes dieron su vida por la patria</li>
      <li>El deber de ser buenos ciudadanos como forma de honrar a nuestros héroes</li>
    </ul>

    <h2>Formación de ciudadanos</h2>
    <p>En el <strong>Colegio Santa María Laura</strong>, creemos que conocer nuestra historia es esencial para formar ciudadanos responsables. La conmemoración del <strong>Combate de Angamos</strong> nos permite:</p>

    <ul>
      <li>Fortalecer el sentido de identidad nacional</li>
      <li>Valorar el sacrificio de quienes defendieron nuestra patria</li>
      <li>Inspirar a nuestros estudiantes a ser ciudadanos comprometidos</li>
      <li>Promover valores de paz, justicia y respeto entre las naciones</li>
      <li>Formar estudiantes que honren el pasado trabajando por un futuro mejor</li>
    </ul>

    <h2>El Huáscar y su simbolismo</h2>
    <p>El monitor <strong>Huáscar</strong> se ha convertido en un símbolo de:</p>

    <ul>
      <li>El heroísmo peruano</li>
      <li>La resistencia frente a la adversidad</li>
      <li>El honor y la valentía</li>
      <li>El sacrificio por la patria</li>
    </ul>

    <h2>Compromiso con la memoria histórica</h2>
    <p>La conmemoración del <strong>Combate de Angamos</strong> refuerza nuestro compromiso de mantener viva la memoria histórica. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo el conocimiento de nuestra historia como parte fundamental de la formación integral de nuestros estudiantes, siempre con el objetivo de formar ciudadanos que honren el pasado, valoren el presente y trabajen por un futuro mejor para nuestro país.</p>

    <p>Que el ejemplo del <strong>Almirante Miguel Grau</strong> y de todos nuestros héroes navales inspire a nuestros estudiantes a ser ciudadanos de honor, comprometidos con el bien común y dispuestos a dar lo mejor de sí mismos por el Perú.</p>
    `,
  },
};
