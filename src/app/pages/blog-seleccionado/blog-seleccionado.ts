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
      id: 'educacion-personalizada-integral',
      slug: 'educacion-personalizada-integral-colegio-santa-maria-laura',
      titulo: 'Educación Personalizada e Integral: El Modelo Educativo del Colegio Santa María Laura',
      subtitulo: 'Descubre cómo desarrollamos las capacidades únicas de cada estudiante en Abancay, Apurímac',
      categoria: 'Educación',
      fecha: '20 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Descubre cómo el Colegio Santa María Laura implementa una educación personalizada e integral que desarrolla las capacidades de cada estudiante en Abancay, Apurímac.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Conoce el modelo de educación personalizada e integral del Colegio Santa María Laura en Abancay. Formación completa que desarrolla capacidades académicas, valores y habilidades para la vida.',
      keywords: ['educación personalizada', 'colegio Abancay', 'educación integral', 'colegio privado Apurímac', 'formación estudiantil'],
      tags: ['Educación', 'Metodología', 'Formación Integral'],
      contenido: `
        <p>En el <strong>Colegio Santa María Laura de Abancay, Apurímac</strong>, creemos firmemente que cada estudiante es único y posee talentos, intereses y ritmos de aprendizaje diferentes. Por esta razón, implementamos un <strong>modelo de educación personalizada e integral</strong> que reconoce y desarrolla las capacidades individuales de cada alumno, preparándolos no solo académicamente, sino también como personas íntegras y ciudadanos responsables.</p>
        
        <h2>¿Qué es la Educación Personalizada e Integral?</h2>
        <p>La educación personalizada e integral es un enfoque pedagógico que va más allá de la estandarización. En el <strong>Colegio Santa María Laura</strong>, este modelo se caracteriza por:</p>
        
        <ul>
          <li><strong>Atención Individualizada:</strong> Cada estudiante recibe seguimiento personalizado a través de preceptoras que conocen sus necesidades, fortalezas y áreas de mejora.</li>
          <li><strong>Desarrollo Integral:</strong> No nos enfocamos únicamente en lo académico, sino que formamos a los estudiantes en todas sus dimensiones: intelectual, emocional, social, física y espiritual.</li>
          <li><strong>Respeto por los Ritmos de Aprendizaje:</strong> Reconocemos que cada estudiante aprende a su propio ritmo y adaptamos nuestras estrategias pedagógicas en consecuencia.</li>
          <li><strong>Formación en Valores:</strong> Integramos valores cristianos y humanos en todas las actividades educativas, formando personas con principios sólidos.</li>
        </ul>
        
        <h2>Componentes del Modelo Educativo</h2>
        
        <h3>1. Plan Curricular Integral</h3>
        <p>Nuestro <strong>Plan Curricular Integral</strong> está diseñado para proporcionar una formación completa que incluye:</p>
        <ul>
          <li>Desarrollo de competencias académicas sólidas</li>
          <li>Formación en valores y virtudes humanas</li>
          <li>Desarrollo de habilidades para la vida</li>
          <li>Preparación para la educación superior y el mundo laboral</li>
        </ul>
        
        <h3>2. Preceptoría Personalizada</h3>
        <p>Una de las características distintivas de nuestro modelo es el sistema de <strong>preceptoría</strong>. Cada familia tiene asignada una preceptora que:</p>
        <ul>
          <li>Conoce profundamente a cada estudiante</li>
          <li>Coordina la acción educativa de todos los profesores</li>
          <li>Asesora a los padres en la educación de sus hijos</li>
          <li>Realiza seguimiento continuo del progreso académico y personal</li>
        </ul>
        
        <h3>3. Metodologías Activas</h3>
        <p>Utilizamos metodologías innovadoras como el <strong>Aprendizaje Basado en Proyectos (ABP)</strong>, que permite a los estudiantes:</p>
        <ul>
          <li>Aplicar conocimientos en situaciones reales</li>
          <li>Desarrollar pensamiento crítico y creativo</li>
          <li>Trabajar colaborativamente</li>
          <li>Resolver problemas complejos</li>
        </ul>
        
        <h2>Beneficios para los Estudiantes</h2>
        <p>La educación personalizada e integral en el <strong>Colegio Santa María Laura</strong> ofrece múltiples beneficios:</p>
        
        <ul>
          <li><strong>Mejor Rendimiento Académico:</strong> Los estudiantes alcanzan su máximo potencial al recibir atención adaptada a sus necesidades.</li>
          <li><strong>Desarrollo de Autonomía:</strong> Aprenden a ser responsables de su propio aprendizaje y a tomar decisiones informadas.</li>
          <li><strong>Formación Integral:</strong> Se desarrollan no solo académicamente, sino también en valores, habilidades sociales y emocionales.</li>
          <li><strong>Preparación para el Futuro:</strong> Adquieren competencias necesarias para enfrentar los desafíos del siglo XXI.</li>
        </ul>
        
        <h2>Compromiso con la Excelencia</h2>
        <p>En el <strong>Colegio Santa María Laura de Abancay</strong>, nuestro compromiso es brindar una educación de calidad que forme personas íntegras, capaces de contribuir positivamente a la sociedad. La educación personalizada e integral no es solo una metodología, es nuestra forma de entender la educación como un proceso de acompañamiento y crecimiento conjunto entre estudiantes, familias y educadores.</p>
        
        <p>Si buscas un <strong>colegio privado en Abancay, Apurímac</strong> que ofrezca una educación personalizada e integral para tus hijos, el Colegio Santa María Laura es la opción ideal. Contáctanos para conocer más sobre nuestro modelo educativo y proceso de admisión.</p>
      `
    },
    {
      id: 'aprendizaje-basado-proyectos-abp',
      slug: 'aprendizaje-basado-proyectos-abp-metodologia-educativa',
      titulo: 'Aprendizaje Basado en Proyectos (ABP): Metodología Innovadora en el Aula',
      subtitulo: 'Cómo el ABP transforma el aprendizaje y desarrolla competencias del siglo XXI en nuestros estudiantes',
      categoria: 'Metodología',
      fecha: '18 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'El ABP transforma el aprendizaje en el Colegio Santa María Laura. Conoce cómo nuestros estudiantes desarrollan competencias a través de proyectos reales y significativos.',
      autor: 'Departamento Pedagógico',
      metaDescripcion: 'Aprendizaje Basado en Proyectos (ABP) en el Colegio Santa María Laura. Metodología educativa innovadora que desarrolla competencias y habilidades del siglo XXI en estudiantes de Abancay.',
      keywords: ['ABP', 'aprendizaje basado en proyectos', 'metodología educativa', 'colegio innovador Abancay', 'educación moderna'],
      tags: ['ABP', 'Metodología', 'Innovación Educativa'],
      contenido: `
        <p>El <strong>Aprendizaje Basado en Proyectos (ABP)</strong> es una metodología educativa innovadora que ha transformado la forma en que enseñamos y aprendemos en el <strong>Colegio Santa María Laura de Abancay</strong>. Esta metodología activa permite a nuestros estudiantes desarrollar competencias esenciales del siglo XXI mientras trabajan en proyectos reales y significativos que conectan el aprendizaje con el mundo que los rodea.</p>
        
        <h2>¿Qué es el Aprendizaje Basado en Proyectos (ABP)?</h2>
        <p>El <strong>ABP</strong> es una metodología pedagógica donde los estudiantes aprenden investigando, diseñando y desarrollando proyectos que responden a preguntas o problemas reales. A diferencia de la enseñanza tradicional, el ABP:</p>
        
        <ul>
          <li>Coloca al estudiante en el centro del proceso de aprendizaje</li>
          <li>Promueve el aprendizaje activo y significativo</li>
          <li>Desarrolla competencias transversales</li>
          <li>Conecta el conocimiento con situaciones de la vida real</li>
          <li>Fomenta el trabajo colaborativo y la comunicación</li>
        </ul>
        
        <h2>Implementación del ABP en el Colegio Santa María Laura</h2>
        <p>En nuestro colegio, el <strong>ABP</strong> se implementa de manera sistemática en todos los niveles educativos, desde inicial hasta secundaria. Nuestros docentes están capacitados para diseñar y facilitar proyectos que:</p>
        
        <h3>1. Abordan Problemas Reales</h3>
        <p>Los proyectos que desarrollan nuestros estudiantes están relacionados con problemáticas de su entorno local y global, como:</p>
        <ul>
          <li>Conservación del medio ambiente en Abancay</li>
          <li>Mejora de la calidad de vida en la comunidad</li>
          <li>Innovación tecnológica para soluciones prácticas</li>
          <li>Promoción de valores y ciudadanía responsable</li>
        </ul>
        
        <h3>2. Desarrollan Competencias Clave</h3>
        <p>A través del ABP, nuestros estudiantes desarrollan:</p>
        <ul>
          <li><strong>Pensamiento Crítico:</strong> Analizan información, evalúan opciones y toman decisiones fundamentadas</li>
          <li><strong>Creatividad e Innovación:</strong> Generan ideas originales y soluciones innovadoras</li>
          <li><strong>Comunicación:</strong> Expresan sus ideas de manera clara y efectiva</li>
          <li><strong>Colaboración:</strong> Trabajan en equipo de manera efectiva</li>
          <li><strong>Competencias Digitales:</strong> Utilizan tecnología de manera productiva</li>
        </ul>
        
        <h3>3. Proceso del ABP en Nuestro Colegio</h3>
        <p>El proceso del ABP en el <strong>Colegio Santa María Laura</strong> sigue estas etapas:</p>
        
        <ol>
          <li><strong>Planteamiento del Problema:</strong> Los estudiantes identifican un problema o pregunta relevante</li>
          <li><strong>Investigación:</strong> Recolectan información de diversas fuentes</li>
          <li><strong>Diseño de Solución:</strong> Planifican y diseñan su proyecto</li>
          <li><strong>Desarrollo:</strong> Implementan su proyecto con apoyo de docentes</li>
          <li><strong>Presentación:</strong> Comparten sus resultados con la comunidad educativa</li>
          <li><strong>Reflexión:</strong> Evalúan su proceso y aprendizajes</li>
        </ol>
        
        <h2>Ejemplos de Proyectos ABP en Nuestro Colegio</h2>
        
        <h3>Proyecto: "Sistema de Riego Inteligente para la Agricultura Local"</h3>
        <p>Estudiantes de secundaria desarrollaron un sistema que utiliza sensores de humedad para optimizar el uso del agua en la agricultura de la región de Apurímac, combinando conocimientos de ciencias, matemáticas y tecnología.</p>
        
        <h3>Proyecto: "Aplicación Móvil para Seguridad Escolar"</h3>
        <p>Un grupo de estudiantes creó una aplicación móvil que mejora la seguridad en el transporte escolar, integrando programación, diseño y trabajo colaborativo.</p>
        
        <h3>Proyecto: "Campaña de Concientización Ambiental"</h3>
        <p>Estudiantes de primaria diseñaron y ejecutaron una campaña para promover el cuidado del medio ambiente en Abancay, desarrollando habilidades de comunicación, liderazgo y ciudadanía.</p>
        
        <h2>Ventajas del ABP para el Aprendizaje</h2>
        <p>La implementación del <strong>ABP en el Colegio Santa María Laura</strong> ha demostrado múltiples beneficios:</p>
        
        <ul>
          <li><strong>Mayor Motivación:</strong> Los estudiantes están más comprometidos cuando trabajan en proyectos que les interesan</li>
          <li><strong>Aprendizaje Profundo:</strong> El conocimiento se adquiere de manera más significativa y duradera</li>
          <li><strong>Desarrollo de Habilidades:</strong> Se fortalecen competencias que serán útiles toda la vida</li>
          <li><strong>Preparación para el Futuro:</strong> Los estudiantes están mejor preparados para la universidad y el mundo laboral</li>
        </ul>
        
        <h2>Compromiso con la Innovación Educativa</h2>
        <p>En el <strong>Colegio Santa María Laura de Abancay</strong>, estamos comprometidos con la innovación educativa. El <strong>Aprendizaje Basado en Proyectos</strong> es una de las metodologías que utilizamos para brindar una educación de calidad que prepare a nuestros estudiantes para los desafíos del siglo XXI.</p>
        
        <p>Si buscas un <strong>colegio en Abancay</strong> que implemente metodologías innovadoras como el ABP, el Colegio Santa María Laura es la mejor opción. Nuestro enfoque educativo combina tradición y modernidad para formar estudiantes competentes y ciudadanos responsables.</p>
      `
    },
    {
      id: 'formacion-valores-estudiantes',
      slug: 'formacion-valores-estudiantes-colegio-privado-abancay',
      titulo: 'Formación en Valores: Construyendo Ciudadanos Responsables en Abancay',
      subtitulo: 'Cómo desarrollamos virtudes humanas y principios éticos en nuestros estudiantes del Colegio Santa María Laura',
      categoria: 'Valores',
      fecha: '16 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'La formación en valores es fundamental en el Colegio Santa María Laura. Descubre cómo desarrollamos virtudes humanas y principios éticos en nuestros estudiantes.',
      autor: 'Área de Formación',
      metaDescripcion: 'Formación en valores en el Colegio Santa María Laura de Abancay. Desarrollo de virtudes humanas, principios éticos y ciudadanía responsable en estudiantes de Apurímac.',
      keywords: ['formación en valores', 'educación en valores', 'colegio católico Abancay', 'valores cristianos', 'ciudadanía responsable'],
      tags: ['Valores', 'Formación Integral', 'Educación'],
      contenido: `
        <p>En el <strong>Colegio Santa María Laura de Abancay, Apurímac</strong>, la <strong>formación en valores</strong> es uno de los pilares fundamentales de nuestro proyecto educativo. Creemos que la educación no puede limitarse únicamente a la transmisión de conocimientos académicos, sino que debe formar personas íntegras con principios sólidos, virtudes humanas y un compromiso genuino con el bien común.</p>
        
        <h2>La Importancia de la Formación en Valores</h2>
        <p>En un mundo en constante cambio, donde los valores tradicionales a veces se ven cuestionados, es más importante que nunca formar estudiantes con una brújula moral clara. La <strong>formación en valores en el Colegio Santa María Laura</strong> busca:</p>
        
        <ul>
          <li>Desarrollar la conciencia moral de los estudiantes</li>
          <li>Fomentar virtudes humanas como la honestidad, el respeto y la responsabilidad</li>
          <li>Formar ciudadanos comprometidos con su comunidad</li>
          <li>Preparar líderes con valores sólidos</li>
          <li>Promover el amor a la verdad y la libertad</li>
        </ul>
        
        <h2>Nuestro Enfoque en la Formación de Valores</h2>
        <p>El <strong>Colegio Santa María Laura</strong> implementa un <strong>Plan de Orientación</strong> que guía toda la acción educativa hacia el desarrollo de la voluntad y la formación en valores. Este plan incluye:</p>
        
        <h3>1. Valores Fundamentales que Promovemos</h3>
        <p>Nuestro programa de formación en valores se centra en:</p>
        
        <ul>
          <li><strong>Respeto:</strong> Hacia uno mismo, los demás y el entorno</li>
          <li><strong>Responsabilidad:</strong> Personal y social</li>
          <li><strong>Honestidad:</strong> En todas las acciones y relaciones</li>
          <li><strong>Solidaridad:</strong> Compromiso con el bienestar de los demás</li>
          <li><strong>Excelencia:</strong> Búsqueda constante de la mejora personal</li>
          <li><strong>Libertad:</strong> Ejercida con responsabilidad</li>
          <li><strong>Verdad:</strong> Amor a la verdad y búsqueda del conocimiento</li>
          <li><strong>Dignidad:</strong> Respeto a la dignidad de toda persona</li>
        </ul>
        
        <h3>2. Estrategias de Formación en Valores</h3>
        <p>En el <strong>Colegio Santa María Laura</strong>, la formación en valores se realiza a través de múltiples estrategias:</p>
        
        <h4>Actividades Formativas</h4>
        <ul>
          <li><strong>Reflexiones Semanales:</strong> Momentos dedicados a reflexionar sobre valores y principios</li>
          <li><strong>Talleres de Valores:</strong> Sesiones interactivas sobre temas específicos</li>
          <li><strong>Proyectos de Servicio:</strong> Actividades de voluntariado en la comunidad de Abancay</li>
          <li><strong>Celebraciones y Rituales:</strong> Momentos que refuerzan la identidad y los valores institucionales</li>
        </ul>
        
        <h4>Formación Doctrinal y Espiritual</h4>
        <p>Con el mayor respeto a la libertad de conciencia, ofrecemos:</p>
        <ul>
          <li>Actividades de formación doctrinal religiosa</li>
          <li>Atención espiritual para estudiantes, docentes y familias</li>
          <li>Celebración de valores cristianos</li>
          <li>Respeto por otras creencias religiosas</li>
        </ul>
        
        <h3>3. El Rol de la Familia</h3>
        <p>Reconocemos que la <strong>formación en valores</strong> es una tarea compartida entre la familia y el colegio. Por eso:</p>
        <ul>
          <li>Involucramos activamente a los padres en la formación de sus hijos</li>
          <li>Ofrecemos talleres y orientación para padres de familia</li>
          <li>Buscamos coherencia entre los valores del hogar y del colegio</li>
          <li>Fomentamos la comunicación constante entre familia y escuela</li>
        </ul>
        
        <h2>Formación de Líderes con Valores</h2>
        <p>Uno de los objetivos del <strong>Colegio Santa María Laura</strong> es formar líderes con valores sólidos. Buscamos educar en los estudiantes una serie de valores humanos que los capacite para convertirse en los líderes que la sociedad actual necesita, haciendo énfasis en:</p>
        
        <ul>
          <li>La formación de la conciencia social</li>
          <li>El compromiso con el bien común</li>
          <li>La capacidad de servicio</li>
          <li>El liderazgo ético y responsable</li>
        </ul>
        
        <h2>Resultados de Nuestra Formación en Valores</h2>
        <p>La <strong>formación en valores en el Colegio Santa María Laura</strong> se refleja en:</p>
        
        <ul>
          <li>Estudiantes que demuestran respeto y consideración hacia los demás</li>
          <li>Un ambiente escolar positivo y acogedor</li>
          <li>Compromiso con actividades de servicio comunitario</li>
          <li>Liderazgo estudiantil basado en valores</li>
          <li>Relaciones familiares fortalecidas</li>
        </ul>
        
        <h2>Compromiso Continuo</h2>
        <p>La <strong>formación en valores</strong> no es algo que se logre de un día para otro. Es un proceso continuo que requiere constancia, ejemplo y dedicación. En el <strong>Colegio Santa María Laura de Abancay</strong>, estamos comprometidos con este proceso, reconociendo que la formación en valores es esencial para el desarrollo integral de nuestros estudiantes y para la construcción de una sociedad mejor.</p>
        
        <p>Si buscas un <strong>colegio privado en Abancay</strong> que priorice la formación en valores y el desarrollo integral de los estudiantes, el Colegio Santa María Laura es la opción ideal. Nuestro enfoque educativo combina excelencia académica con formación en valores para preparar ciudadanos responsables y líderes con principios sólidos.</p>
      `
    },
    {
      id: 'tecnologia-educativa-innovacion',
      slug: 'tecnologia-educativa-innovacion-colegio-santa-maria-laura',
      titulo: 'Tecnología Educativa e Innovación: Preparando Estudiantes para el Futuro Digital',
      subtitulo: 'Cómo el Colegio Santa María Laura integra tecnología de vanguardia para mejorar el aprendizaje',
      categoria: 'Innovación',
      fecha: '14 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'El Colegio Santa María Laura integra tecnología educativa de vanguardia para mejorar el aprendizaje y preparar a los estudiantes para los desafíos del siglo XXI.',
      autor: 'Departamento de Tecnología',
      metaDescripcion: 'Tecnología educativa e innovación en el Colegio Santa María Laura de Abancay. Herramientas digitales, plataformas educativas y metodologías innovadoras para el aprendizaje del siglo XXI.',
      keywords: ['tecnología educativa', 'innovación educativa', 'colegio digital Abancay', 'educación tecnológica', 'plataformas educativas'],
      tags: ['Tecnología', 'Innovación', 'Educación Digital'],
      contenido: `
        <p>En el <strong>Colegio Santa María Laura de Abancay, Apurímac</strong>, reconocemos que la <strong>tecnología educativa</strong> es una herramienta poderosa para transformar el aprendizaje y preparar a nuestros estudiantes para un mundo cada vez más digital. Nuestro compromiso con la innovación educativa nos ha llevado a implementar tecnologías de vanguardia que mejoran significativamente la experiencia de aprendizaje.</p>
        
        <h2>El Rol de la Tecnología en la Educación Moderna</h2>
        <p>La <strong>tecnología educativa</strong> en el <strong>Colegio Santa María Laura</strong> no es un fin en sí mismo, sino un medio para:</p>
        
        <ul>
          <li>Mejorar la calidad del aprendizaje</li>
          <li>Personalizar la educación según las necesidades de cada estudiante</li>
          <li>Desarrollar competencias digitales esenciales</li>
          <li>Preparar a los estudiantes para el futuro laboral</li>
          <li>Facilitar la comunicación y colaboración</li>
        </ul>
        
        <h2>Tecnologías Implementadas en Nuestro Colegio</h2>
        <p>El <strong>Colegio Santa María Laura</strong> ha invertido en diversas tecnologías educativas para enriquecer el proceso de enseñanza-aprendizaje:</p>
        
        <h3>1. Pizarras Interactivas</h3>
        <p>Todas nuestras aulas están equipadas con <strong>pizarras interactivas</strong> que permiten:</p>
        <ul>
          <li>Clases más dinámicas y participativas</li>
          <li>Visualización de contenidos multimedia</li>
          <li>Interacción directa con los materiales educativos</li>
          <li>Mejor comprensión de conceptos complejos</li>
        </ul>
        
        <h3>2. Plataformas Educativas Digitales</h3>
        <p>Utilizamos <strong>plataformas de gestión de aprendizaje (LMS)</strong> que ofrecen:</p>
        <ul>
          <li>Acceso a recursos educativos en línea</li>
          <li>Comunicación constante entre estudiantes, docentes y padres</li>
          <li>Seguimiento del progreso académico</li>
          <li>Actividades y tareas digitales</li>
          <li>Biblioteca digital con recursos actualizados</li>
        </ul>
        
        <h3>3. Laboratorios de Robótica y Programación</h3>
        <p>Nuestros <strong>laboratorios de robótica</strong> permiten a los estudiantes:</p>
        <ul>
          <li>Aprender programación de manera práctica</li>
          <li>Desarrollar proyectos de robótica educativa</li>
          <li>Fomentar el pensamiento lógico y la resolución de problemas</li>
          <li>Prepararse para carreras en tecnología</li>
        </ul>
        
        <h3>4. Aulas de Informática Modernas</h3>
        <p>Contamos con <strong>aulas de informática</strong> equipadas con:</p>
        <ul>
          <li>Computadoras de última generación</li>
          <li>Software educativo especializado</li>
          <li>Acceso a internet de alta velocidad</li>
          <li>Herramientas de productividad y creatividad</li>
        </ul>
        
        <h3>5. Biblioteca Digital</h3>
        <p>Nuestra <strong>biblioteca digital</strong> ofrece:</p>
        <ul>
          <li>Acceso a libros electrónicos y recursos digitales</li>
          <li>Bases de datos académicas</li>
          <li>Revistas y publicaciones especializadas</li>
          <li>Recursos multimedia educativos</li>
        </ul>
        
        <h2>Capacitación Docente en Tecnología</h2>
        <p>Reconocemos que la <strong>tecnología educativa</strong> solo es efectiva cuando los docentes saben utilizarla adecuadamente. Por eso, en el <strong>Colegio Santa María Laura</strong>:</p>
        
        <ul>
          <li>Capacitamos continuamente a nuestros docentes en el uso de tecnologías educativas</li>
          <li>Fomentamos la actualización permanente del profesorado</li>
          <li>Compartimos mejores prácticas entre educadores</li>
          <li>Mantenemos un carácter innovador en tecnología educativa y creatividad pedagógica</li>
        </ul>
        
        <h2>Desarrollo de Competencias Digitales</h2>
        <p>A través de la <strong>tecnología educativa</strong>, nuestros estudiantes desarrollan competencias digitales esenciales:</p>
        
        <ul>
          <li><strong>Alfabetización Digital:</strong> Uso efectivo de herramientas tecnológicas</li>
          <li><strong>Pensamiento Computacional:</strong> Resolución de problemas mediante la programación</li>
          <li><strong>Ciudadanía Digital:</strong> Uso responsable y ético de la tecnología</li>
          <li><strong>Colaboración Digital:</strong> Trabajo en equipo mediante herramientas tecnológicas</li>
          <li><strong>Creatividad Digital:</strong> Creación de contenidos digitales</li>
        </ul>
        
        <h2>Impacto de la Tecnología en el Aprendizaje</h2>
        <p>La implementación de <strong>tecnología educativa</strong> en el <strong>Colegio Santa María Laura</strong> ha tenido un impacto positivo en:</p>
        
        <ul>
          <li><strong>Motivación Estudiantil:</strong> Los estudiantes están más comprometidos con el aprendizaje</li>
          <li><strong>Comprensión:</strong> Mejor asimilación de conceptos complejos</li>
          <li><strong>Participación:</strong> Mayor interacción en las clases</li>
          <li><strong>Preparación:</strong> Estudiantes mejor preparados para la universidad y el mundo laboral</li>
        </ul>
        
        <h2>Innovación Continua</h2>
        <p>En el <strong>Colegio Santa María Laura de Abancay</strong>, la <strong>innovación educativa</strong> es un proceso continuo. Estamos siempre explorando nuevas tecnologías y metodologías que puedan mejorar la educación de nuestros estudiantes. Nuestro compromiso es mantenernos a la vanguardia de la tecnología educativa mientras preservamos los valores y principios que nos caracterizan.</p>
        
        <h2>Preparación para el Futuro</h2>
        <p>La <strong>tecnología educativa</strong> en nuestro colegio no solo mejora el aprendizaje actual, sino que prepara a nuestros estudiantes para un futuro donde la tecnología será aún más relevante. Al desarrollar competencias digitales desde temprana edad, nuestros estudiantes están mejor preparados para:</p>
        
        <ul>
          <li>La educación superior</li>
          <li>El mundo laboral del siglo XXI</li>
          <li>La ciudadanía digital responsable</li>
          <li>La innovación y el emprendimiento</li>
        </ul>
        
        <p>Si buscas un <strong>colegio en Abancay</strong> que integre tecnología educativa de vanguardia con una formación en valores sólida, el Colegio Santa María Laura es la mejor opción. Nuestro enfoque equilibrado combina innovación tecnológica con principios educativos tradicionales para formar estudiantes preparados para el futuro.</p>
      `
    },
    {
      id: 'proyecto-ciencias-innovacion',
      slug: 'proyecto-ciencias-innovacion',
      titulo: 'Proyecto de Ciencias: Innovación y Creatividad',
      subtitulo: 'Estudiantes demuestran excelencia en proyectos científicos innovadores',
      categoria: 'Proyectos',
      fecha: '15 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Nuestros estudiantes presentaron proyectos que integran tecnología, investigación y solución de problemas reales.',
      contenido: `
        <p>En el Colegio Santa María Laura, estamos orgullosos de presentar los proyectos científicos desarrollados por nuestros estudiantes, quienes han demostrado una capacidad excepcional para integrar tecnología, investigación y solución de problemas reales.</p>
        
        <h2>Proyectos Destacados</h2>
        <p>Los estudiantes de secundaria presentaron una variedad de proyectos que abordan problemáticas actuales de nuestra comunidad y el mundo. Entre los más destacados se encuentran:</p>
        
        <ul>
          <li><strong>Sistema de Riego Inteligente:</strong> Un proyecto que utiliza sensores de humedad para optimizar el uso del agua en la agricultura local.</li>
          <li><strong>Aplicación Móvil para Seguridad:</strong> Desarrollo de una app que ayuda a mejorar la seguridad en el transporte escolar.</li>
          <li><strong>Energía Renovable:</strong> Prototipos de sistemas de energía solar para uso doméstico.</li>
        </ul>
        
        <h2>Metodología Aplicada</h2>
        <p>Estos proyectos fueron desarrollados utilizando la metodología de Aprendizaje Basado en Proyectos (ABP), que permite a los estudiantes:</p>
        
        <ul>
          <li>Identificar problemas reales de su entorno</li>
          <li>Investigar y proponer soluciones innovadoras</li>
          <li>Trabajar en equipo de manera colaborativa</li>
          <li>Desarrollar habilidades técnicas y de comunicación</li>
        </ul>
        
        <h2>Reconocimientos</h2>
        <p>Varios de estos proyectos fueron seleccionados para participar en ferias científicas regionales, donde nuestros estudiantes obtuvieron reconocimientos por su innovación y creatividad.</p>
        
        <p>Estamos comprometidos con fomentar la investigación y la innovación en nuestros estudiantes, preparándolos para los desafíos del futuro.</p>
      `,
      autor: 'Departamento de Ciencias',
      tags: ['Ciencias', 'Innovación', 'Proyectos', 'Tecnología']
    },
    {
      id: 'semana-cultural-arte',
      slug: 'semana-cultural-arte-musica-tradicion',
      titulo: 'Semana Cultural: Arte, Música y Tradición',
      subtitulo: 'Celebramos la identidad y el talento de nuestros estudiantes',
      categoria: 'Cultura',
      fecha: '10 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Celebramos la identidad y el talento de nuestros estudiantes en una semana llena de actividades culturales.',
      contenido: `
        <p>La Semana Cultural del Colegio Santa María Laura fue un evento extraordinario que celebró la identidad, el talento y la creatividad de nuestros estudiantes a través de diversas manifestaciones artísticas.</p>
        
        <h2>Actividades Realizadas</h2>
        <p>Durante toda la semana, nuestros estudiantes participaron en:</p>
        
        <ul>
          <li><strong>Festival de Música:</strong> Presentaciones de coros, grupos instrumentales y solistas que interpretaron música tradicional y contemporánea.</li>
          <li><strong>Exposición de Arte:</strong> Muestra de pinturas, esculturas y trabajos artísticos realizados por estudiantes de todos los niveles.</li>
          <li><strong>Presentaciones Teatrales:</strong> Obras de teatro que reflejaron valores y tradiciones peruanas.</li>
          <li><strong>Danzas Tradicionales:</strong> Presentaciones de danzas folclóricas de diferentes regiones del Perú.</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>Esta semana cultural no solo fue una celebración artística, sino también una oportunidad para:</p>
        
        <ul>
          <li>Fortalecer la identidad cultural de nuestros estudiantes</li>
          <li>Promover el trabajo en equipo y la colaboración</li>
          <li>Desarrollar la confianza y autoestima</li>
          <li>Valorar nuestras tradiciones y patrimonio cultural</li>
        </ul>
        
        <h2>Participación de la Comunidad</h2>
        <p>Padres de familia, docentes y personal del colegio se unieron para hacer de esta semana un evento memorable. La participación activa de toda la comunidad educativa demostró nuestro compromiso con la formación integral de nuestros estudiantes.</p>
      `,
      autor: 'Área de Cultura',
      tags: ['Cultura', 'Arte', 'Música', 'Tradición']
    },
    {
      id: 'reconocimientos-academicos-2025',
      slug: 'reconocimientos-academicos-2025-colegio-santa-maria-laura',
      titulo: 'Reconocimientos Académicos 2025',
      subtitulo: 'Felicitamos a nuestros estudiantes destacados',
      categoria: 'Reconocimientos',
      fecha: '5 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Felicitamos a nuestros estudiantes destacados por su esfuerzo, disciplina y excelencia académica.',
      contenido: `
        <p>El Colegio Santa María Laura se enorgullece de reconocer el esfuerzo, la disciplina y la excelencia académica de nuestros estudiantes durante el año escolar 2024.</p>
        
        <h2>Ceremonia de Reconocimiento</h2>
        <p>En una emotiva ceremonia, reconocimos a estudiantes que destacaron en diferentes áreas:</p>
        
        <ul>
          <li><strong>Excelencia Académica:</strong> Estudiantes con los mejores promedios en cada nivel</li>
          <li><strong>Mejora Continua:</strong> Reconocimiento a quienes mostraron mayor crecimiento académico</li>
          <li><strong>Valores y Liderazgo:</strong> Estudiantes que destacaron por su ejemplo y servicio</li>
          <li><strong>Deportes y Arte:</strong> Reconocimiento a talentos en diferentes disciplinas</li>
        </ul>
        
        <h2>Mensaje de la Dirección</h2>
        <p>La directora del colegio destacó que estos reconocimientos no solo celebran logros académicos, sino también el desarrollo integral de nuestros estudiantes, incluyendo valores, actitudes y habilidades para la vida.</p>
        
        <h2>Compromiso Continuo</h2>
        <p>Estos reconocimientos refuerzan nuestro compromiso de seguir brindando una educación de calidad que prepare a nuestros estudiantes para enfrentar los desafíos del futuro con excelencia y valores sólidos.</p>
      `,
      autor: 'Dirección Académica',
      tags: ['Reconocimientos', 'Excelencia', 'Académico']
    },
    {
      id: 'campeonato-interescolar-triunfos',
      slug: 'campeonato-interescolar-triunfos-valores-deportivos',
      titulo: 'Campeonato Interescolar: Triunfos y Valores',
      subtitulo: 'Nuestros equipos destacan en competencias deportivas',
      categoria: 'Deportes',
      fecha: '28 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Nuestros equipos deportivos destacaron en competencias interescolares, demostrando disciplina y valores.',
      contenido: `
        <p>Los equipos deportivos del Colegio Santa María Laura participaron exitosamente en diversos campeonatos interescolares, demostrando no solo habilidades deportivas, sino también valores fundamentales como el trabajo en equipo, la disciplina y el respeto.</p>
        
        <h2>Resultados Destacados</h2>
        <p>Nuestros estudiantes obtuvieron excelentes resultados en:</p>
        
        <ul>
          <li><strong>Fútbol:</strong> Subcampeones en la categoría juvenil</li>
          <li><strong>Voleibol:</strong> Tercer lugar en categoría femenina</li>
          <li><strong>Atletismo:</strong> Varios primeros lugares en diferentes pruebas</li>
          <li><strong>Básquet:</strong> Participación destacada en torneo regional</li>
        </ul>
        
        <h2>Valores en Acción</h2>
        <p>Más allá de los resultados, lo más importante fue ver cómo nuestros estudiantes demostraron:</p>
        
        <ul>
          <li>Respeto hacia los adversarios y árbitros</li>
          <li>Trabajo en equipo y colaboración</li>
          <li>Perseverancia y esfuerzo constante</li>
          <li>Deportividad y juego limpio</li>
        </ul>
        
        <h2>Formación Integral</h2>
        <p>Estos logros deportivos reflejan nuestra formación integral, donde el deporte es una herramienta para desarrollar no solo habilidades físicas, sino también valores y carácter.</p>
      `,
      autor: 'Área de Deportes',
      tags: ['Deportes', 'Competencias', 'Valores']
    },
    {
      id: 'implementacion-nuevas-tecnologias',
      slug: 'implementacion-nuevas-tecnologias-educativas',
      titulo: 'Implementación de Nuevas Tecnologías',
      subtitulo: 'El colegio continúa innovando en tecnología educativa',
      categoria: 'Innovación',
      fecha: '20 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'El colegio continúa innovando con la implementación de nuevas tecnologías educativas.',
      contenido: `
        <p>El Colegio Santa María Laura ha implementado nuevas tecnologías educativas para mejorar el proceso de enseñanza-aprendizaje y preparar mejor a nuestros estudiantes para el futuro digital.</p>
        
        <h2>Tecnologías Implementadas</h2>
        <p>Entre las nuevas tecnologías incorporadas se encuentran:</p>
        
        <ul>
          <li><strong>Pizarras Interactivas:</strong> En todas las aulas para facilitar el aprendizaje visual</li>
          <li><strong>Plataformas Educativas:</strong> Sistemas de gestión de aprendizaje en línea</li>
          <li><strong>Laboratorios de Robótica:</strong> Equipamiento para programación y robótica educativa</li>
          <li><strong>Biblioteca Digital:</strong> Acceso a recursos educativos digitales</li>
        </ul>
        
        <h2>Capacitación Docente</h2>
        <p>Nuestros docentes recibieron capacitación especializada para utilizar estas tecnologías de manera efectiva, asegurando que la innovación tecnológica se traduzca en mejor aprendizaje.</p>
        
        <h2>Impacto en el Aprendizaje</h2>
        <p>La implementación de estas tecnologías ha permitido:</p>
        
        <ul>
          <li>Mayor participación de los estudiantes</li>
          <li>Aprendizaje más interactivo y dinámico</li>
          <li>Desarrollo de competencias digitales</li>
          <li>Preparación para el mundo tecnológico actual</li>
        </ul>
      `,
      autor: 'Departamento de Tecnología',
      tags: ['Tecnología', 'Innovación', 'Educación']
    },
    {
      id: 'programa-formacion-valores',
      slug: 'programa-formacion-valores-estudiantes',
      titulo: 'Programa de Formación en Valores',
      subtitulo: 'Fortalecimiento de valores y principios institucionales',
      categoria: 'Valores',
      fecha: '15 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Desarrollamos actividades que fortalecen los valores y principios institucionales.',
      contenido: `
        <p>El Programa de Formación en Valores del Colegio Santa María Laura es una iniciativa integral que busca fortalecer los valores y principios que caracterizan a nuestra comunidad educativa.</p>
        
        <h2>Actividades Realizadas</h2>
        <p>Durante el año, desarrollamos diversas actividades formativas:</p>
        
        <ul>
          <li><strong>Talleres de Valores:</strong> Sesiones interactivas sobre respeto, responsabilidad y honestidad</li>
          <li><strong>Proyectos de Servicio:</strong> Actividades de voluntariado en la comunidad</li>
          <li><strong>Reflexiones Semanales:</strong> Momentos de reflexión sobre valores y principios</li>
          <li><strong>Reconocimientos:</strong> Celebración de actitudes y comportamientos ejemplares</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>Nuestro programa se enfoca en promover:</p>
        
        <ul>
          <li>Respeto hacia uno mismo y los demás</li>
          <li>Responsabilidad personal y social</li>
          <li>Honestidad e integridad</li>
          <li>Solidaridad y servicio</li>
          <li>Excelencia en todas las actividades</li>
        </ul>
        
        <h2>Impacto en la Comunidad</h2>
        <p>Este programa ha tenido un impacto positivo en toda la comunidad educativa, fortaleciendo las relaciones interpersonales y creando un ambiente de respeto y colaboración.</p>
      `,
      autor: 'Área de Formación',
      tags: ['Valores', 'Formación', 'Principios']
    },
    {
      id: 'taller-padres-familia',
      slug: 'taller-padres-familia-educacion-casa',
      titulo: 'Taller para Padres de Familia: Educación en Casa',
      subtitulo: 'Estrategias para apoyar la educación desde el hogar',
      categoria: 'Formación',
      fecha: '10 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Taller especializado para padres sobre cómo apoyar la educación de sus hijos desde el hogar.',
      contenido: `
        <p>Realizamos un taller especializado dirigido a padres de familia sobre cómo apoyar efectivamente la educación de sus hijos desde el hogar, fortaleciendo la alianza familia-colegio.</p>
        
        <h2>Temas Abordados</h2>
        <p>El taller cubrió diversos aspectos importantes:</p>
        
        <ul>
          <li><strong>Creación de Ambientes de Estudio:</strong> Cómo organizar espacios en casa que favorezcan el aprendizaje</li>
          <li><strong>Rutinas y Hábitos:</strong> Establecimiento de rutinas que promuevan la responsabilidad</li>
          <li><strong>Comunicación Efectiva:</strong> Estrategias para mantener comunicación positiva con los hijos</li>
          <li><strong>Apoyo en Tareas:</strong> Cómo ayudar sin hacer las tareas por ellos</li>
          <li><strong>Manejo de Tecnología:</strong> Uso responsable de dispositivos y plataformas educativas</li>
        </ul>
        
        <h2>Participación Activa</h2>
        <p>Los padres participaron activamente en dinámicas grupales, compartieron experiencias y recibieron orientación personalizada de nuestros especialistas.</p>
        
        <h2>Compromiso Continuo</h2>
        <p>Este taller forma parte de nuestro compromiso continuo con la formación de padres, reconociendo que la educación es una tarea compartida entre familia y colegio.</p>
      `,
      autor: 'Orientación Familiar',
      tags: ['Padres', 'Formación', 'Familia']
    },
    {
      id: 'intercambio-cultural',
      slug: 'intercambio-cultural-colegios-internacionales',
      titulo: 'Intercambio Cultural con Colegios Internacionales',
      subtitulo: 'Enriqueciendo la perspectiva global de nuestros estudiantes',
      categoria: 'Cultura',
      fecha: '5 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Nuestros estudiantes participaron en un intercambio cultural que enriqueció su perspectiva global.',
      contenido: `
        <p>Nuestros estudiantes participaron en un intercambio cultural con colegios internacionales, una experiencia que enriqueció significativamente su perspectiva global y valores interculturales.</p>
        
        <h2>Actividades del Intercambio</h2>
        <p>Durante el intercambio, nuestros estudiantes:</p>
        
        <ul>
          <li>Compartieron presentaciones sobre la cultura peruana</li>
          <li>Participaron en actividades culturales de otros países</li>
          <li>Practicaron idiomas en contextos reales</li>
          <li>Establecieron amistades internacionales</li>
          <li>Conocieron diferentes sistemas educativos</li>
        </ul>
        
        <h2>Valores Desarrollados</h2>
        <p>Esta experiencia promovió:</p>
        
        <ul>
          <li>Apertura a otras culturas y formas de pensar</li>
          <li>Respeto por la diversidad</li>
          <li>Comunicación intercultural</li>
          <li>Valoración de nuestra propia identidad cultural</li>
        </ul>
        
        <h2>Impacto en los Estudiantes</h2>
        <p>Los estudiantes regresaron con una visión más amplia del mundo, mayor confianza en sus habilidades comunicativas y un profundo aprecio tanto por su cultura como por otras culturas.</p>
      `,
      autor: 'Relaciones Internacionales',
      tags: ['Intercambio', 'Cultura', 'Internacional']
    },
    {
      id: 'feria-cientifica-2024',
      slug: 'feria-cientifica-2024-proyectos-destacados',
      titulo: 'Feria Científica 2024: Proyectos Destacados',
      subtitulo: 'Mostrando el talento y creatividad de nuestros estudiantes',
      categoria: 'Proyectos',
      fecha: '30 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'La feria científica anual mostró el talento y creatividad de nuestros estudiantes en proyectos de investigación.',
      contenido: `
        <p>La Feria Científica Anual del Colegio Santa María Laura fue un evento extraordinario que mostró el talento, la creatividad y el espíritu investigador de nuestros estudiantes.</p>
        
        <h2>Proyectos Presentados</h2>
        <p>Se presentaron más de 50 proyectos científicos en diversas áreas:</p>
        
        <ul>
          <li><strong>Ciencias Naturales:</strong> Experimentos sobre biología, química y física</li>
          <li><strong>Matemáticas:</strong> Aplicaciones prácticas de conceptos matemáticos</li>
          <li><strong>Tecnología:</strong> Proyectos de programación y robótica</li>
          <li><strong>Medio Ambiente:</strong> Soluciones para problemas ambientales</li>
        </ul>
        
        <h2>Metodología Científica</h2>
        <p>Todos los proyectos siguieron el método científico, demostrando que nuestros estudiantes pueden:</p>
        
        <ul>
          <li>Formular preguntas de investigación</li>
          <li>Diseñar experimentos apropiados</li>
          <li>Recopilar y analizar datos</li>
          <li>Presentar conclusiones fundamentadas</li>
        </ul>
        
        <h2>Reconocimientos</h2>
        <p>Los mejores proyectos recibieron reconocimientos y algunos fueron seleccionados para participar en ferias científicas regionales y nacionales.</p>
      `,
      autor: 'Departamento de Ciencias',
      tags: ['Ciencias', 'Feria', 'Proyectos']
    },
    {
      id: 'olimpiadas-matematicas',
      slug: 'olimpiadas-matematicas-excelencia-dedicacion',
      titulo: 'Olimpiadas Matemáticas: Excelencia y Dedication',
      subtitulo: 'Nuestros estudiantes destacan en competencias matemáticas',
      categoria: 'Académico',
      fecha: '25 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Nuestros estudiantes destacaron en las olimpiadas matemáticas regionales.',
      contenido: `
        <p>Nuestros estudiantes participaron exitosamente en las Olimpiadas Matemáticas Regionales, demostrando excelencia académica y dedicación al estudio de las matemáticas.</p>
        
        <h2>Resultados Destacados</h2>
        <p>Varios de nuestros estudiantes obtuvieron reconocimientos:</p>
        
        <ul>
          <li>Primer lugar en categoría secundaria</li>
          <li>Segundo lugar en categoría primaria</li>
          <li>Menciones de honor en diferentes niveles</li>
        </ul>
        
        <h2>Preparación</h2>
        <p>Estos logros son resultado de un programa de preparación que incluye sesiones de entrenamiento, resolución de problemas y desarrollo del pensamiento lógico-matemático.</p>
      `,
      autor: 'Departamento de Matemáticas',
      tags: ['Matemáticas', 'Olimpiadas', 'Académico']
    },
    {
      id: 'festival-artistico',
      slug: 'festival-artistico-expresion-creatividad',
      titulo: 'Festival Artístico: Expresión y Creatividad',
      subtitulo: 'Celebrando el talento artístico de nuestros estudiantes',
      categoria: 'Arte',
      fecha: '20 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'El festival artístico anual mostró el talento creativo de nuestros estudiantes.',
      contenido: `
        <p>El Festival Artístico Anual del Colegio Santa María Laura fue una celebración del talento, la creatividad y la expresión artística de nuestros estudiantes.</p>
        
        <h2>Presentaciones</h2>
        <p>El festival incluyó presentaciones en:</p>
        
        <ul>
          <li>Música: Coros, orquestas y solistas</li>
          <li>Danza: Folclore, contemporáneo y ballet</li>
          <li>Teatro: Obras originales y adaptaciones</li>
          <li>Artes Visuales: Exposición de pinturas y esculturas</li>
        </ul>
        
        <h2>Desarrollo Integral</h2>
        <p>Este festival refleja nuestro compromiso con el desarrollo integral, reconociendo que las artes son fundamentales para la formación completa de nuestros estudiantes.</p>
      `,
      autor: 'Área de Arte',
      tags: ['Arte', 'Festival', 'Creatividad']
    },
    {
      id: 'voluntariado-comunitario',
      slug: 'voluntariado-comunitario-servicio-solidaridad',
      titulo: 'Voluntariado Comunitario: Servicio y Solidaridad',
      subtitulo: 'Estudiantes participan en actividades de servicio a la comunidad',
      categoria: 'Valores',
      fecha: '15 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Nuestros estudiantes participaron en actividades de voluntariado que fortalecen valores de servicio.',
      contenido: `
        <p>Nuestros estudiantes participaron en diversas actividades de voluntariado comunitario, demostrando nuestro compromiso con la formación de ciudadanos responsables y solidarios.</p>
        
        <h2>Actividades Realizadas</h2>
        <p>Entre las actividades de voluntariado se incluyeron:</p>
        
        <ul>
          <li>Visitas a hogares de ancianos</li>
          <li>Apoyo en comedores populares</li>
          <li>Limpieza y embellecimiento de espacios públicos</li>
          <li>Apoyo educativo a niños en situación vulnerable</li>
        </ul>
        
        <h2>Valores Promovidos</h2>
        <p>Estas actividades promueven valores fundamentales como la solidaridad, el servicio, la empatía y la responsabilidad social.</p>
      `,
      autor: 'Área de Formación',
      tags: ['Voluntariado', 'Servicio', 'Valores']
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
