import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

interface BlogPost {
  id: string;
  slug: string;
  titulo: string;
  subtitulo?: string;
  categoria: string;
  fecha: string;
  imagen: string;
  excerpt: string;
  contenido: string;
  autor?: string;
  tags?: string[];
  metaDescripcion?: string;
  keywords?: string[];
}

@Component({
  selector: 'app-blog-seleccionado',
  imports: [RouterLink, CommonModule],
  templateUrl: './blog-seleccionado.html',
  styleUrl: './blog-seleccionado.css',
})
export class BlogSeleccionado implements OnInit {
  blogPost: BlogPost | null = null;
  relatedPosts: BlogPost[] = [];

  private allBlogPosts: BlogPost[] = [
    {
      id: 'dia-internacional-educacion',
      slug: 'dia-internacional-educacion-24-enero',
      titulo: 'Día Internacional de la Educación - 24 de Enero',
      subtitulo: 'Reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa',
      categoria: 'Efemérides',
      fecha: '24 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'El Colegio Santa María Laura se une a la celebración mundial del Día Internacional de la Educación, reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Celebración del Día Internacional de la Educación en el Colegio Santa María Laura de Abancay. Compromiso con educación de calidad, inclusiva y equitativa para todos los estudiantes.',
      keywords: ['día internacional educación', 'educación calidad', 'colegio Abancay', 'educación inclusiva'],
      tags: ['Educación', 'Efemérides', 'Calidad Educativa'],
      contenido: `
        <p>El <strong>24 de enero</strong> se celebra el <strong>Día Internacional de la Educación</strong>, una fecha establecida por la Organización de las Naciones Unidas (ONU) para reconocer el papel fundamental que desempeña la educación en la construcción de sociedades más justas, pacíficas y sostenibles. En el <strong>Colegio Santa María Laura de Abancay</strong>, nos unimos a esta celebración mundial reafirmando nuestro compromiso inquebrantable con una educación de calidad, inclusiva y equitativa para todos nuestros estudiantes.</p>
        
        <h2>El Significado del Día Internacional de la Educación</h2>
        <p>Este día nos recuerda que la educación es un derecho humano fundamental y un bien público que debe estar al alcance de todos, sin distinción. La educación no solo transmite conocimientos, sino que también desarrolla habilidades, valores y actitudes que permiten a las personas participar plenamente en la sociedad y contribuir al desarrollo sostenible.</p>
        
        <h2>Nuestro Compromiso con la Educación de Calidad</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, entendemos que una educación de calidad va más allá de la transmisión de conocimientos académicos. Nuestro modelo educativo se fundamenta en:</p>
        
        <ul>
          <li><strong>Educación Personalizada:</strong> Reconocemos que cada estudiante es único y requiere atención individualizada para desarrollar su máximo potencial.</li>
          <li><strong>Formación Integral:</strong> Desarrollamos no solo las competencias académicas, sino también los valores, habilidades sociales y emocionales de nuestros estudiantes.</li>
          <li><strong>Metodologías Innovadoras:</strong> Implementamos el Aprendizaje Basado en Proyectos (ABP) y otras metodologías activas que hacen del aprendizaje una experiencia significativa.</li>
          <li><strong>Inclusión y Equidad:</strong> Trabajamos para que todos nuestros estudiantes, independientemente de sus circunstancias, tengan acceso a una educación de excelencia.</li>
        </ul>
        
        <h2>Actividades de Celebración</h2>
        <p>Para conmemorar este día tan importante, realizamos diversas actividades en nuestra comunidad educativa:</p>
        
        <ul>
          <li>Reflexiones sobre el derecho a la educación y su importancia para el desarrollo personal y social</li>
          <li>Presentaciones de proyectos estudiantiles que demuestran aprendizajes significativos</li>
          <li>Charlas sobre la importancia de la educación continua y el aprendizaje a lo largo de la vida</li>
          <li>Reconocimiento a docentes y estudiantes que destacan por su compromiso con la excelencia educativa</li>
        </ul>
        
        <h2>El Impacto de la Educación en Nuestra Comunidad</h2>
        <p>La educación que brindamos en el <strong>Colegio Santa María Laura</strong> tiene un impacto profundo en nuestra comunidad de Abancay. Formamos estudiantes que:</p>
        
        <ul>
          <li>Están preparados académicamente para continuar estudios superiores</li>
          <li>Poseen valores sólidos que los guían en sus decisiones</li>
          <li>Desarrollan habilidades para la vida que les permiten enfrentar los desafíos del futuro</li>
          <li>Contribuyen positivamente a su comunidad y al desarrollo del país</li>
        </ul>
        
        <h2>Compromiso Continuo</h2>
        <p>El <strong>Día Internacional de la Educación</strong> no es solo una fecha para celebrar, sino también una oportunidad para reflexionar sobre nuestro compromiso continuo con la excelencia educativa. En el <strong>Colegio Santa María Laura</strong>, trabajamos cada día para brindar una educación que transforme vidas y construya un futuro mejor para nuestros estudiantes y nuestra comunidad.</p>
        
        <p>Reafirmamos nuestro compromiso de seguir siendo un referente en educación de calidad en Abancay, Apurímac, formando estudiantes íntegros, competentes y comprometidos con el bien común.</p>
      `
    },
    {
      id: 'segundo-dia-logro',
      slug: 'segundo-dia-logro-colegio-santa-maria-laura',
      titulo: '2do Día del Logro: Celebrando los Aprendizajes de Nuestros Estudiantes',
      subtitulo: 'Una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias',
      categoria: 'Eventos',
      fecha: '15 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'El Segundo Día del Logro fue una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias desarrolladas durante el año escolar.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Segundo Día del Logro en el Colegio Santa María Laura. Celebración de aprendizajes, proyectos y competencias desarrolladas por nuestros estudiantes durante el año escolar.',
      keywords: ['día del logro', 'aprendizajes', 'proyectos estudiantiles', 'colegio Abancay'],
      tags: ['Eventos', 'Aprendizajes', 'Proyectos'],
      contenido: `
        <p>El <strong>Segundo Día del Logro</strong> del <strong>Colegio Santa María Laura</strong> fue una jornada extraordinaria que reunió a toda nuestra comunidad educativa para celebrar los aprendizajes, proyectos y competencias desarrolladas por nuestros estudiantes durante el año escolar 2024. Este evento representa uno de los momentos más significativos de nuestro calendario académico, donde los estudiantes son los protagonistas y demuestran todo lo que han aprendido.</p>
        
        <h2>¿Qué es el Día del Logro?</h2>
        <p>El <strong>Día del Logro</strong> es una estrategia pedagógica que permite evidenciar los aprendizajes alcanzados por los estudiantes durante el año escolar. Es un espacio donde los estudiantes demuestran sus competencias, habilidades y conocimientos adquiridos a través de la presentación de proyectos, exposiciones, demostraciones prácticas y actividades diversas.</p>
        
        <h2>Proyectos y Presentaciones Destacadas</h2>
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
        
        <h2>Metodología Aplicada</h2>
        <p>Los proyectos presentados fueron desarrollados utilizando metodologías activas, especialmente el <strong>Aprendizaje Basado en Proyectos (ABP)</strong>, que permitió a los estudiantes:</p>
        
        <ul>
          <li>Identificar problemas reales de su entorno</li>
          <li>Investigar y buscar soluciones innovadoras</li>
          <li>Trabajar colaborativamente en equipos</li>
          <li>Desarrollar competencias del siglo XXI</li>
          <li>Aplicar conocimientos de manera práctica y significativa</li>
        </ul>
        
        <h2>Participación de la Comunidad</h2>
        <p>El <strong>Día del Logro</strong> contó con la participación activa de:</p>
        
        <ul>
          <li><strong>Estudiantes:</strong> Protagonistas principales, presentando sus aprendizajes con orgullo y entusiasmo</li>
          <li><strong>Docentes:</strong> Guiando y acompañando a los estudiantes en sus presentaciones</li>
          <li><strong>Padres de Familia:</strong> Asistiendo y celebrando los logros de sus hijos</li>
          <li><strong>Directivos:</strong> Reconociendo el esfuerzo y dedicación de toda la comunidad educativa</li>
        </ul>
        
        <h2>Reconocimientos y Logros</h2>
        <p>Durante el evento, se reconocieron diversos logros de nuestros estudiantes:</p>
        
        <ul>
          <li>Proyectos destacados por su innovación y creatividad</li>
          <li>Mejores presentaciones en cada nivel educativo</li>
          <li>Reconocimiento a estudiantes que mostraron mayor crecimiento académico</li>
          <li>Premios a proyectos que demostraron impacto positivo en la comunidad</li>
        </ul>
        
        <h2>Impacto en el Aprendizaje</h2>
        <p>El <strong>Día del Logro</strong> tiene un impacto significativo en el proceso de aprendizaje de nuestros estudiantes:</p>
        
        <ul>
          <li>Fortalece la autoestima y confianza de los estudiantes</li>
          <li>Motiva a los estudiantes a seguir aprendiendo y mejorando</li>
          <li>Permite a los docentes evaluar el impacto de sus estrategias pedagógicas</li>
          <li>Involucra a las familias en el proceso educativo de sus hijos</li>
          <li>Celebra el esfuerzo y dedicación de toda la comunidad educativa</li>
        </ul>
        
        <h2>Compromiso con la Excelencia</h2>
        <p>El <strong>Segundo Día del Logro</strong> refleja nuestro compromiso continuo con la excelencia educativa. En el <strong>Colegio Santa María Laura</strong>, creemos que es fundamental reconocer y celebrar los aprendizajes de nuestros estudiantes, ya que esto fortalece su motivación y les demuestra que su esfuerzo tiene valor y significado.</p>
        
        <p>Continuaremos realizando este tipo de eventos que evidencian la calidad de la educación que brindamos y el compromiso de nuestros estudiantes con su propio aprendizaje y desarrollo integral.</p>
      `
    },
    {
      id: 'campana-navidad-laureana-solidaria',
      slug: 'campana-navidad-laureana-solidaria',
      titulo: 'Campaña Navidad Laureana Solidaria: Compartiendo Alegría y Esperanza',
      subtitulo: 'Nuestra comunidad educativa se unió para llevar alegría y apoyo a familias necesitadas',
      categoria: 'Valores',
      fecha: '20 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Nuestra comunidad educativa se unió en la Campaña Navidad Laureana Solidaria, llevando alegría, esperanza y apoyo a familias necesitadas de nuestra comunidad.',
      autor: 'Área de Formación',
      metaDescripcion: 'Campaña Navidad Laureana Solidaria del Colegio Santa María Laura. Iniciativa solidaria que lleva alegría y apoyo a familias necesitadas de Abancay durante la Navidad.',
      keywords: ['navidad solidaria', 'valores', 'solidaridad', 'colegio Abancay', 'ayuda social'],
      tags: ['Valores', 'Solidaridad', 'Navidad'],
      contenido: `
        <p>La <strong>Campaña Navidad Laureana Solidaria</strong> es una de las iniciativas más significativas del <strong>Colegio Santa María Laura</strong>, donde toda nuestra comunidad educativa se une para llevar alegría, esperanza y apoyo a familias necesitadas de nuestra querida ciudad de Abancay. Esta campaña refleja los valores de solidaridad, generosidad y amor al prójimo que caracterizan a nuestra institución.</p>
        
        <h2>El Espíritu de la Campaña</h2>
        <p>La <strong>Navidad Laureana Solidaria</strong> nace del deseo de compartir con quienes más lo necesitan, especialmente durante una época tan significativa como la Navidad. Esta iniciativa busca no solo brindar ayuda material, sino también transmitir esperanza, cariño y el mensaje de que nadie está solo en nuestra comunidad.</p>
        
        <h2>Organización y Participación</h2>
        <p>La campaña involucra a toda nuestra comunidad educativa:</p>
        
        <ul>
          <li><strong>Estudiantes:</strong> Participan activamente en la recolección de donaciones, organización de actividades y entrega de ayuda</li>
          <li><strong>Padres de Familia:</strong> Contribuyen con donaciones y apoyo logístico</li>
          <li><strong>Docentes y Personal:</strong> Coordinan y organizan las actividades de la campaña</li>
          <li><strong>Dirección:</strong> Lidera y apoya la iniciativa institucional</li>
        </ul>
        
        <h2>Actividades Realizadas</h2>
        <p>Durante la <strong>Campaña Navidad Laureana Solidaria</strong>, se realizaron diversas actividades:</p>
        
        <h3>Recolección de Donaciones</h3>
        <ul>
          <li>Alimentos no perecederos para canastas navideñas</li>
          <li>Juguetes nuevos para niños y niñas</li>
          <li>Ropa y calzado en buen estado</li>
          <li>Artículos de primera necesidad</li>
          <li>Materiales escolares para el próximo año</li>
        </ul>
        
        <h3>Actividades de Entrega</h3>
        <ul>
          <li>Visitas a familias identificadas como necesitadas</li>
          <li>Entrega de canastas navideñas con alimentos y regalos</li>
          <li>Actividades recreativas para niños</li>
          <li>Momentos de compartir y compañía</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>Esta campaña fortalece valores fundamentales en nuestros estudiantes:</p>
        
        <ul>
          <li><strong>Solidaridad:</strong> Aprender a compartir con quienes más lo necesitan</li>
          <li><strong>Generosidad:</strong> Dar sin esperar nada a cambio</li>
          <li><strong>Empatía:</strong> Ponerse en el lugar del otro y comprender sus necesidades</li>
          <li><strong>Responsabilidad Social:</strong> Reconocer nuestro deber de ayudar a nuestra comunidad</li>
          <li><strong>Gratitud:</strong> Valorar lo que tenemos y compartirlo con otros</li>
        </ul>
        
        <h2>Impacto en la Comunidad</h2>
        <p>La <strong>Campaña Navidad Laureana Solidaria</strong> tiene un impacto positivo tanto en las familias beneficiadas como en nuestra comunidad educativa:</p>
        
        <ul>
          <li>Lleva alegría y esperanza a familias que atraviesan dificultades</li>
          <li>Fortalece los vínculos entre nuestra comunidad educativa y la comunidad de Abancay</li>
          <li>Forma en nuestros estudiantes una conciencia social y solidaria</li>
          <li>Demuestra que la educación va más allá del aula y se extiende a la comunidad</li>
        </ul>
        
        <h2>Testimonios y Experiencias</h2>
        <p>Los estudiantes que participaron en la campaña compartieron experiencias significativas:</p>
        
        <ul>
          <li>"Fue increíble ver la sonrisa de los niños al recibir sus regalos"</li>
          <li>"Aprendí que dar es más gratificante que recibir"</li>
          <li>"Me di cuenta de lo afortunado que soy y quiero ayudar más"</li>
          <li>"Esta experiencia me enseñó el verdadero significado de la Navidad"</li>
        </ul>
        
        <h2>Compromiso Continuo</h2>
        <p>La <strong>Campaña Navidad Laureana Solidaria</strong> no es una actividad aislada, sino parte de nuestro compromiso continuo con la formación en valores y la responsabilidad social. En el <strong>Colegio Santa María Laura</strong>, creemos que la educación debe formar ciudadanos comprometidos con el bien común y capaces de contribuir positivamente a su comunidad.</p>
        
        <p>Continuaremos realizando este tipo de iniciativas que fortalecen los valores de nuestros estudiantes y demuestran que la educación va más allá de las aulas, extendiéndose a la construcción de una sociedad más justa y solidaria.</p>
      `
    },
    {
      id: 'conmemoracion-batalla-ayacucho',
      slug: 'conmemoracion-batalla-ayacucho',
      titulo: 'Conmemoración de la Batalla de Ayacucho: Honrando Nuestra Historia',
      subtitulo: 'Reflexionando sobre el valor, la libertad y la identidad nacional',
      categoria: 'Efemérides',
      fecha: '9 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Conmemoramos la Batalla de Ayacucho, fecha histórica que marcó la independencia de América. Nuestros estudiantes reflexionaron sobre el valor, la libertad y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
      metaDescripcion: 'Conmemoración de la Batalla de Ayacucho en el Colegio Santa María Laura. Reflexión sobre la historia, la independencia y los valores patrios en nuestros estudiantes.',
      keywords: ['batalla ayacucho', 'independencia', 'historia perú', 'efemérides', 'colegio Abancay'],
      tags: ['Efemérides', 'Historia', 'Patria'],
      contenido: `
        <p>El <strong>9 de diciembre</strong> conmemoramos uno de los acontecimientos más importantes de nuestra historia: la <strong>Batalla de Ayacucho</strong>, librada en 1824, que marcó el fin definitivo del dominio español en América del Sur y consolidó la independencia de nuestro continente. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a reflexionar sobre el valor, la libertad, la identidad nacional y los principios que deben guiar a los ciudadanos peruanos.</p>
        
        <h2>El Significado Histórico de la Batalla de Ayacucho</h2>
        <p>La <strong>Batalla de Ayacucho</strong>, también conocida como la Batalla de la Quinua, fue el enfrentamiento decisivo de las guerras de independencia hispanoamericanas. Esta batalla, librada en las pampas de Ayacucho, selló la independencia de América del Sur y marcó el fin de casi tres siglos de dominio colonial español en nuestro continente.</p>
        
        <h2>Actividades de Conmemoración</h2>
        <p>Para conmemorar esta fecha tan importante, realizamos diversas actividades educativas:</p>
        
        <h3>Reflexiones Históricas</h3>
        <ul>
          <li>Charlas sobre el contexto histórico de la batalla</li>
          <li>Análisis de las causas y consecuencias de la independencia</li>
          <li>Estudio de los personajes históricos que participaron en la batalla</li>
          <li>Reflexión sobre el significado de la libertad y la independencia</li>
        </ul>
        
        <h3>Actividades Artísticas</h3>
        <ul>
          <li>Representaciones teatrales sobre la batalla</li>
          <li>Creación de murales y trabajos artísticos</li>
          <li>Presentaciones de danzas tradicionales</li>
          <li>Recitales de poesía patriótica</li>
        </ul>
        
        <h3>Proyectos de Investigación</h3>
        <ul>
          <li>Investigaciones sobre los héroes de la batalla</li>
          <li>Análisis del impacto de la independencia en el Perú</li>
          <li>Estudios sobre la construcción de la identidad nacional</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>La conmemoración de la <strong>Batalla de Ayacucho</strong> nos permite reflexionar sobre valores fundamentales:</p>
        
        <ul>
          <li><strong>Valor y Coraje:</strong> Los héroes de Ayacucho demostraron un valor extraordinario al luchar por la libertad</li>
          <li><strong>Libertad:</strong> La independencia nos recuerda el valor de la libertad y la importancia de defenderla</li>
          <li><strong>Identidad Nacional:</strong> La batalla es parte fundamental de nuestra identidad como nación</li>
          <li><strong>Unidad:</strong> La victoria fue posible gracias a la unión de diferentes pueblos y culturas</li>
          <li><strong>Patriotismo:</strong> El amor a la patria y el compromiso con el bien común</li>
        </ul>
        
        <h2>Héroes de la Batalla</h2>
        <p>Durante las actividades, nuestros estudiantes conocieron y reflexionaron sobre los héroes de la <strong>Batalla de Ayacucho</strong>:</p>
        
        <ul>
          <li><strong>Antonio José de Sucre:</strong> El Gran Mariscal de Ayacucho, estratega de la victoria</li>
          <li><strong>Simón Bolívar:</strong> El Libertador, visionario de la independencia americana</li>
          <li><strong>José de la Mar:</strong> Héroe peruano que participó en la batalla</li>
          <li>Y todos los soldados anónimos que dieron su vida por la libertad</li>
        </ul>
        
        <h2>Reflexión sobre la Independencia</h2>
        <p>La conmemoración nos invita a reflexionar sobre el verdadero significado de la independencia:</p>
        
        <ul>
          <li>La independencia no fue solo un hecho histórico, sino un proceso que continúa</li>
          <li>Ser independientes significa ser libres para tomar nuestras propias decisiones</li>
          <li>La verdadera independencia se construye día a día con trabajo, honestidad y compromiso</li>
          <li>Debemos honrar la memoria de nuestros héroes siendo buenos ciudadanos</li>
        </ul>
        
        <h2>Formación de Ciudadanos</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, creemos que conocer nuestra historia es fundamental para formar ciudadanos responsables. La conmemoración de la <strong>Batalla de Ayacucho</strong> nos permite:</p>
        
        <ul>
          <li>Fortalecer el sentido de pertenencia y orgullo nacional</li>
          <li>Comprender que la libertad se gana y se mantiene con responsabilidad</li>
          <li>Valorar los sacrificios de quienes lucharon por nuestra independencia</li>
          <li>Inspirar a nuestros estudiantes a ser ciudadanos comprometidos con el bien común</li>
        </ul>
        
        <h2>Compromiso con la Historia</h2>
        <p>La conmemoración de la <strong>Batalla de Ayacucho</strong> refuerza nuestro compromiso de formar estudiantes que conozcan, valoren y honren nuestra historia. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo el conocimiento de nuestra historia patria como parte fundamental de la formación integral de nuestros estudiantes.</p>
      `
    },
    {
      id: 'dia-inmaculada-concepcion',
      slug: 'dia-inmaculada-concepcion',
      titulo: 'Día de la Inmaculada Concepción: Celebrando Nuestra Fe',
      subtitulo: 'Una fecha especial que nos invita a reflexionar sobre los valores cristianos',
      categoria: 'Religioso',
      fecha: '8 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Celebramos el Día de la Inmaculada Concepción, una fecha especial en nuestro calendario que nos invita a reflexionar sobre los valores cristianos y la fe que guía nuestra institución.',
      autor: 'Área de Formación Religiosa',
      metaDescripcion: 'Celebración del Día de la Inmaculada Concepción en el Colegio Santa María Laura. Reflexión sobre valores cristianos y la fe que caracteriza nuestra institución educativa.',
      keywords: ['inmaculada concepción', 'valores cristianos', 'fe', 'colegio católico Abancay'],
      tags: ['Religioso', 'Valores', 'Fe'],
      contenido: `
        <p>El <strong>8 de diciembre</strong> celebramos el <strong>Día de la Inmaculada Concepción</strong>, una de las festividades más importantes del calendario católico. En el <strong>Colegio Santa María Laura</strong>, esta fecha tiene un significado especial, ya que nos invita a reflexionar sobre los valores cristianos que fundamentan nuestro proyecto educativo y la fe que guía nuestra misión de formar estudiantes íntegros y comprometidos con el bien.</p>
        
        <h2>El Significado de la Inmaculada Concepción</h2>
        <p>La <strong>Inmaculada Concepción</strong> es el dogma católico que proclama que la Virgen María fue preservada del pecado original desde el momento de su concepción. Esta celebración nos invita a reflexionar sobre la pureza, la gracia divina y el ejemplo de vida que representa la Virgen María para los cristianos.</p>
        
        <h2>Celebración en Nuestro Colegio</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, conmemoramos esta fecha con diversas actividades que fortalecen nuestra identidad católica y nuestros valores:</p>
        
        <h3>Actividades Religiosas</h3>
        <ul>
          <li>Misa especial en honor a la Inmaculada Concepción</li>
          <li>Oración comunitaria con toda la comunidad educativa</li>
          <li>Reflexiones sobre el ejemplo de la Virgen María</li>
          <li>Actividades de formación religiosa para estudiantes</li>
        </ul>
        
        <h3>Actividades Formativas</h3>
        <ul>
          <li>Charlas sobre los valores que representa la Virgen María</li>
          <li>Talleres sobre la importancia de la pureza y la integridad</li>
          <li>Reflexiones sobre el papel de la mujer en la sociedad</li>
          <li>Actividades que promueven el respeto y la dignidad humana</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> nos permite reflexionar sobre valores fundamentales:</p>
        
        <ul>
          <li><strong>Pureza e Integridad:</strong> El ejemplo de la Virgen María nos invita a vivir con pureza de corazón e integridad</li>
          <li><strong>Humildad:</strong> La humildad de María es un ejemplo para todos</li>
          <li><strong>Obediencia a Dios:</strong> El "sí" de María nos enseña la importancia de seguir la voluntad divina</li>
          <li><strong>Servicio:</strong> María se puso al servicio de los demás, especialmente de su prima Isabel</li>
          <li><strong>Fe:</strong> La fe inquebrantable de María es un modelo para nuestra vida</li>
        </ul>
        
        <h2>Formación en Valores Cristianos</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, la formación en valores cristianos es parte fundamental de nuestro proyecto educativo. La celebración de la <strong>Inmaculada Concepción</strong> nos permite:</p>
        
        <ul>
          <li>Fortalecer la identidad católica de nuestra institución</li>
          <li>Promover valores que guíen la vida de nuestros estudiantes</li>
          <li>Ofrecer espacios de reflexión y crecimiento espiritual</li>
          <li>Formar estudiantes con principios sólidos y valores cristianos</li>
        </ul>
        
        <h2>Respeto a la Libertad Religiosa</h2>
        <p>Si bien el <strong>Colegio Santa María Laura</strong> tiene una identidad católica, respetamos profundamente la libertad religiosa de todos los miembros de nuestra comunidad. Las actividades religiosas son de carácter voluntario, y quienes profesan otras creencias son tratados con el mismo respeto y consideración.</p>
        
        <h2>Impacto en la Formación</h2>
        <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> tiene un impacto positivo en la formación de nuestros estudiantes:</p>
        
        <ul>
          <li>Fortalecimiento de valores morales y éticos</li>
          <li>Desarrollo de la dimensión espiritual</li>
          <li>Promoción del respeto y la dignidad humana</li>
          <li>Formación de una conciencia moral sólida</li>
        </ul>
        
        <h2>Compromiso Continuo</h2>
        <p>La celebración del <strong>Día de la Inmaculada Concepción</strong> refuerza nuestro compromiso de formar estudiantes con valores cristianos sólidos. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo la formación religiosa y espiritual como parte integral de la educación que brindamos, siempre con respeto a la libertad de conciencia y en un ambiente de tolerancia y comprensión.</p>
      `
    },
    {
      id: 'batalla-tarapaca',
      slug: 'batalla-tarapaca',
      titulo: 'Batalla de Tarapacá: Recordando el Heroísmo Peruano',
      subtitulo: 'Una oportunidad para fortalecer el amor patrio y la identidad nacional',
      categoria: 'Efemérides',
      fecha: '27 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Conmemoramos la Batalla de Tarapacá, recordando el heroísmo y valentía de nuestros héroes peruanos. Una oportunidad para fortalecer el amor patrio y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
      metaDescripcion: 'Conmemoración de la Batalla de Tarapacá en el Colegio Santa María Laura. Reflexión sobre el heroísmo peruano y el fortalecimiento de la identidad nacional.',
      keywords: ['batalla tarapacá', 'heroísmo peruano', 'historia perú', 'efemérides', 'colegio Abancay'],
      tags: ['Efemérides', 'Historia', 'Patria'],
      contenido: `
        <p>El <strong>27 de noviembre</strong> conmemoramos la <strong>Batalla de Tarapacá</strong>, un episodio heroico de la Guerra del Pacífico donde las fuerzas peruanas, a pesar de las adversidades, demostraron un valor extraordinario. En el <strong>Colegio Santa María Laura</strong>, esta fecha nos invita a recordar el heroísmo de nuestros compatriotas y a fortalecer el amor patrio y la identidad nacional en nuestros estudiantes.</p>
        
        <h2>El Contexto Histórico</h2>
        <p>La <strong>Batalla de Tarapacá</strong> tuvo lugar el 27 de noviembre de 1879, durante la Guerra del Pacífico. A pesar de las dificultades y la inferioridad numérica, las tropas peruanas, lideradas por el coronel Andrés Avelino Cáceres, lograron una victoria significativa que demostró el coraje y la determinación del ejército peruano.</p>
        
        <h2>Actividades de Conmemoración</h2>
        <p>Para honrar esta fecha histórica, realizamos diversas actividades educativas:</p>
        
        <h3>Estudios Históricos</h3>
        <ul>
          <li>Análisis del contexto histórico de la Guerra del Pacífico</li>
          <li>Estudio de las estrategias militares utilizadas</li>
          <li>Investigación sobre los héroes de la batalla</li>
          <li>Reflexión sobre las causas y consecuencias del conflicto</li>
        </ul>
        
        <h3>Actividades Artísticas</h3>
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
        
        <h2>Valores Promovidos</h2>
        <p>La conmemoración de la <strong>Batalla de Tarapacá</strong> nos permite reflexionar sobre valores fundamentales:</p>
        
        <ul>
          <li><strong>Heroísmo:</strong> El valor y la determinación frente a la adversidad</li>
          <li><strong>Patriotismo:</strong> El amor y compromiso con la patria</li>
          <li><strong>Sacrificio:</strong> La disposición de dar todo por la defensa de la nación</li>
          <li><strong>Honor:</strong> La lucha por principios y valores superiores</li>
          <li><strong>Unidad:</strong> La importancia de unirse frente a los desafíos</li>
        </ul>
        
        <h2>Reflexión sobre la Historia</h2>
        <p>La conmemoración nos invita a reflexionar sobre:</p>
        
        <ul>
          <li>La importancia de conocer nuestra historia para no repetir errores</li>
          <li>El valor de la paz y la resolución pacífica de conflictos</li>
          <li>La necesidad de fortalecer nuestra identidad nacional</li>
          <li>El deber de honrar la memoria de nuestros héroes siendo buenos ciudadanos</li>
        </ul>
        
        <h2>Formación de Ciudadanos</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, creemos que conocer nuestra historia es esencial para formar ciudadanos responsables. La conmemoración de la <strong>Batalla de Tarapacá</strong> nos permite:</p>
        
        <ul>
          <li>Fortalecer el sentido de pertenencia nacional</li>
          <li>Valorar el sacrificio de quienes defendieron nuestra patria</li>
          <li>Inspirar a nuestros estudiantes a ser ciudadanos comprometidos</li>
          <li>Promover valores de paz, justicia y respeto entre las naciones</li>
        </ul>
        
        <h2>Compromiso con la Memoria Histórica</h2>
        <p>La conmemoración de la <strong>Batalla de Tarapacá</strong> refuerza nuestro compromiso de mantener viva la memoria histórica. En el <strong>Colegio Santa María Laura</strong>, continuaremos promoviendo el conocimiento de nuestra historia como parte fundamental de la formación integral de nuestros estudiantes, siempre con el objetivo de formar ciudadanos que honren el pasado y trabajen por un futuro mejor para nuestro país.</p>
      `
    },
    {
      id: 'dia-derechos-nino',
      slug: 'dia-derechos-nino',
      titulo: 'Día de los Derechos del Niño: Protegiendo y Promoviendo los Derechos de la Infancia',
      subtitulo: 'Promoviendo la conciencia sobre los derechos fundamentales de la infancia',
      categoria: 'Efemérides',
      fecha: '20 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Celebramos el Día de los Derechos del Niño, promoviendo la conciencia sobre los derechos fundamentales de la infancia y la importancia de proteger y respetar a todos los niños.',
      autor: 'Área de Formación',
      metaDescripcion: 'Celebración del Día de los Derechos del Niño en el Colegio Santa María Laura. Promoción de los derechos fundamentales de la infancia y protección de los niños.',
      keywords: ['derechos del niño', 'infancia', 'protección infantil', 'colegio Abancay', 'derechos humanos'],
      tags: ['Efemérides', 'Derechos', 'Infancia'],
      contenido: `
        <p>El <strong>20 de noviembre</strong> celebramos el <strong>Día Universal de los Derechos del Niño</strong>, una fecha establecida por las Naciones Unidas para conmemorar la aprobación de la Convención sobre los Derechos del Niño en 1989. En el <strong>Colegio Santa María Laura</strong>, esta celebración nos invita a reflexionar sobre la importancia de proteger, respetar y promover los derechos fundamentales de todos los niños y niñas.</p>
        
        <h2>El Significado de los Derechos del Niño</h2>
        <p>Los derechos del niño son aquellos derechos humanos específicos que reconocen las necesidades especiales de protección y cuidado que requieren los menores de edad. Estos derechos incluyen el derecho a la vida, la educación, la salud, la protección contra el abuso y la explotación, y el derecho a participar en decisiones que les afectan.</p>
        
        <h2>Actividades de Celebración</h2>
        <p>Para conmemorar este día tan importante, realizamos diversas actividades educativas:</p>
        
        <h3>Talleres sobre Derechos</h3>
        <ul>
          <li>Talleres interactivos sobre los derechos fundamentales de los niños</li>
          <li>Actividades que enseñan a los estudiantes a reconocer y defender sus derechos</li>
          <li>Charlas sobre la importancia del respeto y la protección de la infancia</li>
          <li>Actividades que promueven la igualdad y la no discriminación</li>
        </ul>
        
        <h3>Actividades Artísticas</h3>
        <ul>
          <li>Creación de murales sobre los derechos del niño</li>
          <li>Presentaciones teatrales que representan los derechos fundamentales</li>
          <li>Concursos de dibujo y expresión artística</li>
          <li>Exposiciones de trabajos estudiantiles</li>
        </ul>
        
        <h2>Derechos Fundamentales Promovidos</h2>
        <p>Durante las actividades, enfatizamos los siguientes derechos fundamentales:</p>
        
        <ul>
          <li><strong>Derecho a la Educación:</strong> Todos los niños tienen derecho a una educación de calidad</li>
          <li><strong>Derecho a la Salud:</strong> Acceso a servicios de salud adecuados</li>
          <li><strong>Derecho a la Protección:</strong> Protección contra el abuso, la violencia y la explotación</li>
          <li><strong>Derecho a la Participación:</strong> Derecho a expresar opiniones y ser escuchados</li>
          <li><strong>Derecho a la Igualdad:</strong> Todos los niños tienen los mismos derechos, sin discriminación</li>
          <li><strong>Derecho a la Identidad:</strong> Derecho a un nombre, nacionalidad y familia</li>
        </ul>
        
        <h2>Formación en Valores</h2>
        <p>La celebración del <strong>Día de los Derechos del Niño</strong> nos permite formar en valores fundamentales:</p>
        
        <ul>
          <li><strong>Respeto:</strong> Respetar los derechos de todos, especialmente de los más vulnerables</li>
          <li><strong>Empatía:</strong> Ponerse en el lugar de otros niños que pueden estar en situaciones difíciles</li>
          <li><strong>Responsabilidad:</strong> Reconocer que todos tenemos la responsabilidad de proteger a los niños</li>
          <li><strong>Solidaridad:</strong> Apoyar a otros niños que pueden necesitar ayuda</li>
        </ul>
        
        <h2>Protección en Nuestro Colegio</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, estamos comprometidos con la protección de los derechos de todos nuestros estudiantes:</p>
        
        <ul>
          <li>Ambientes seguros y protectores para todos los estudiantes</li>
          <li>Políticas claras contra el acoso y la violencia escolar</li>
          <li>Protocolos de protección y atención a situaciones de vulnerabilidad</li>
          <li>Formación continua de docentes en protección de derechos</li>
          <li>Espacios de escucha y apoyo para los estudiantes</li>
        </ul>
        
        <h2>Involucramiento de la Comunidad</h2>
        <p>La celebración involucra a toda nuestra comunidad educativa:</p>
        
        <ul>
          <li><strong>Estudiantes:</strong> Aprenden sobre sus derechos y cómo defenderlos</li>
          <li><strong>Docentes:</strong> Se capacitan en protección de derechos y detección de situaciones de riesgo</li>
          <li><strong>Padres de Familia:</strong> Reciben información sobre cómo proteger los derechos de sus hijos</li>
          <li><strong>Directivos:</strong> Aseguran que las políticas de protección se implementen correctamente</li>
        </ul>
        
        <h2>Compromiso Continuo</h2>
        <p>El <strong>Día de los Derechos del Niño</strong> refuerza nuestro compromiso continuo de proteger y promover los derechos de todos nuestros estudiantes. En el <strong>Colegio Santa María Laura</strong>, trabajamos cada día para crear un ambiente donde todos los niños y niñas se sientan seguros, respetados y valorados, y donde sus derechos sean una realidad, no solo una aspiración.</p>
      `
    },
    {
      id: 'dia-educacion-primaria',
      slug: 'dia-educacion-primaria',
      titulo: 'Día de la Educación Primaria: Reconociendo la Base de la Formación',
      subtitulo: 'Celebrando la importancia fundamental de la educación primaria',
      categoria: 'Efemérides',
      fecha: '17 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Celebramos el Día de la Educación Primaria, reconociendo la importancia fundamental de esta etapa educativa como base sólida para el desarrollo integral de nuestros estudiantes.',
      autor: 'Nivel Primaria',
      metaDescripcion: 'Celebración del Día de la Educación Primaria en el Colegio Santa María Laura. Reconocimiento de la importancia de la educación primaria como base del desarrollo integral.',
      keywords: ['educación primaria', 'nivel primaria', 'formación integral', 'colegio Abancay'],
      tags: ['Efemérides', 'Educación Primaria', 'Formación'],
      contenido: `
        <p>El <strong>17 de noviembre</strong> celebramos el <strong>Día de la Educación Primaria</strong>, una fecha que nos invita a reconocer la importancia fundamental de esta etapa educativa en la formación integral de nuestros estudiantes. En el <strong>Colegio Santa María Laura</strong>, la educación primaria es considerada la base sólida sobre la cual se construyen todos los aprendizajes posteriores y se desarrollan las competencias fundamentales para la vida.</p>
        
        <h2>La Importancia de la Educación Primaria</h2>
        <p>La <strong>educación primaria</strong> es la etapa educativa que comprende los primeros años de escolaridad formal (de 6 a 11 años aproximadamente). Esta etapa es fundamental porque:</p>
        
        <ul>
          <li>Establece las bases del aprendizaje permanente</li>
          <li>Desarrolla las competencias fundamentales de lectura, escritura y matemáticas</li>
          <li>Fomenta el desarrollo de habilidades sociales y emocionales</li>
          <li>Construye los valores y principios que guiarán la vida del estudiante</li>
          <li>Prepara para los desafíos académicos y personales futuros</li>
        </ul>
        
        <h2>Nuestro Modelo de Educación Primaria</h2>
        <p>En el <strong>Colegio Santa María Laura</strong>, nuestra propuesta de educación primaria se caracteriza por:</p>
        
        <h3>Formación Integral</h3>
        <ul>
          <li>Desarrollo de competencias académicas sólidas</li>
          <li>Formación en valores y principios</li>
          <li>Desarrollo de habilidades para la vida</li>
          <li>Fomento de la creatividad y el pensamiento crítico</li>
        </ul>
        
        <h3>Metodologías Activas</h3>
        <ul>
          <li>Aprendizaje Basado en Proyectos (ABP)</li>
          <li>Uso de tecnología educativa</li>
          <li>Aprendizaje colaborativo</li>
          <li>Actividades prácticas y experimentales</li>
        </ul>
        
        <h2>Actividades de Celebración</h2>
        <p>Para celebrar el <strong>Día de la Educación Primaria</strong>, realizamos diversas actividades:</p>
        
        <h3>Presentaciones de Aprendizajes</h3>
        <ul>
          <li>Exposición de proyectos desarrollados por los estudiantes</li>
          <li>Demostraciones de competencias adquiridas</li>
          <li>Presentaciones de trabajos destacados</li>
          <li>Muestras de habilidades desarrolladas</li>
        </ul>
        
        <h3>Actividades Recreativas</h3>
        <ul>
          <li>Juegos educativos que refuerzan aprendizajes</li>
          <li>Actividades deportivas y de recreación</li>
          <li>Presentaciones artísticas y culturales</li>
          <li>Celebraciones que unen a toda la comunidad primaria</li>
        </ul>
        
        <h2>Competencias Desarrolladas</h2>
        <p>En nuestra educación primaria, desarrollamos competencias fundamentales:</p>
        
        <ul>
          <li><strong>Comunicación:</strong> Lectura comprensiva, escritura creativa y expresión oral</li>
          <li><strong>Matemáticas:</strong> Razonamiento lógico, resolución de problemas y pensamiento matemático</li>
          <li><strong>Ciencias:</strong> Observación, experimentación y pensamiento científico</li>
          <li><strong>Valores:</strong> Respeto, responsabilidad, honestidad y solidaridad</li>
          <li><strong>Habilidades Sociales:</strong> Trabajo en equipo, comunicación y resolución de conflictos</li>
        </ul>
        
        <h2>El Rol de los Docentes</h2>
        <p>Nuestros docentes de primaria desempeñan un rol fundamental:</p>
        
        <ul>
          <li>Son facilitadores del aprendizaje, no solo transmisores de conocimiento</li>
          <li>Conocen a cada estudiante y adaptan su enseñanza a sus necesidades</li>
          <li>Crean ambientes de aprendizaje motivadores y seguros</li>
          <li>Fomentan el amor por el aprendizaje y la curiosidad</li>
          <li>Forman en valores y principios fundamentales</li>
        </ul>
        
        <h2>Participación de las Familias</h2>
        <p>Reconocemos que la educación primaria es una tarea compartida:</p>
        
        <ul>
          <li>Las familias son los primeros educadores de sus hijos</li>
          <li>Mantenemos comunicación constante con los padres</li>
          <li>Involucramos a las familias en el proceso educativo</li>
          <li>Ofrecemos orientación y apoyo a los padres</li>
        </ul>
        
        <h2>Preparación para el Futuro</h2>
        <p>La educación primaria en el <strong>Colegio Santa María Laura</strong> prepara a nuestros estudiantes para:</p>
        
        <ul>
          <li>Continuar exitosamente en la educación secundaria</li>
          <li>Desarrollar habilidades de aprendizaje autónomo</li>
          <li>Adquirir competencias para la vida</li>
          <li>Formar una base sólida de valores y principios</li>
        </ul>
        
        <h2>Compromiso con la Excelencia</h2>
        <p>El <strong>Día de la Educación Primaria</strong> refuerza nuestro compromiso de brindar una educación primaria de excelencia. En el <strong>Colegio Santa María Laura</strong>, continuaremos trabajando para que nuestros estudiantes de primaria reciban la mejor formación posible, estableciendo bases sólidas que les permitan alcanzar su máximo potencial y convertirse en ciudadanos responsables y comprometidos con el bien común.</p>
      `
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const blogSlug = params['id'];
      // Buscar por slug primero, si no existe buscar por id (retrocompatibilidad)
      this.blogPost = this.allBlogPosts.find(post => post.slug === blogSlug || post.id === blogSlug) || null;
      
      if (this.blogPost) {
        // Actualizar meta tags para SEO
        this.updateMetaTags();
        
        // Obtener posts relacionados (misma categoría, excluyendo el actual)
        this.relatedPosts = this.allBlogPosts
          .filter(post => post.categoria === this.blogPost!.categoria && post.id !== this.blogPost!.id)
          .slice(0, 3);
      }
    });
  }

  private updateMetaTags() {
    if (!this.blogPost) return;
    
    // Actualizar título de la página
    if (typeof document !== 'undefined') {
      document.title = `${this.blogPost.titulo} | Colegio Santa María Laura - Blog`;
      
      // Actualizar meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', this.blogPost.metaDescripcion || this.blogPost.excerpt);
      
      // Actualizar meta keywords
      if (this.blogPost.keywords && this.blogPost.keywords.length > 0) {
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
          metaKeywords = document.createElement('meta');
          metaKeywords.setAttribute('name', 'keywords');
          document.head.appendChild(metaKeywords);
        }
        metaKeywords.setAttribute('content', this.blogPost.keywords.join(', '));
      }
      
      // Open Graph tags para redes sociales
      this.updateOpenGraphTags();
    }
  }

  private updateOpenGraphTags() {
    if (!this.blogPost || typeof document === 'undefined') return;
    
    const ogTags = [
      { property: 'og:title', content: this.blogPost.titulo },
      { property: 'og:description', content: this.blogPost.metaDescripcion || this.blogPost.excerpt },
      { property: 'og:image', content: window.location.origin + this.blogPost.imagen },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: window.location.href }
    ];
    
    ogTags.forEach(tag => {
      let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('property', tag.property);
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', tag.content);
    });
  }

  getWhatsAppShareUrl(): string {
    if (!this.blogPost) return '';
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Mira esta publicación: ${this.blogPost.titulo}`);
    return `https://api.whatsapp.com/send?text=${text}%20${url}`;
  }

  getFacebookShareUrl(): string {
    if (!this.blogPost) return '';
    const url = encodeURIComponent(window.location.href);
    return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  }
}
