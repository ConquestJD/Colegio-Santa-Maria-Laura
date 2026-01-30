import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface BlogPost {
  id: string;
  slug: string;
  titulo: string;
  categoria: string;
  fecha: string;
  imagen: string;
  excerpt: string;
  autor?: string;
  metaDescripcion?: string;
  keywords?: string[];
}

@Component({
  selector: 'app-blog',
  imports: [RouterLink, CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  blogPosts: BlogPost[] = [
    {
      id: 'educacion-personalizada-integral',
      slug: 'educacion-personalizada-integral-colegio-santa-maria-laura',
      titulo: 'Educación Personalizada e Integral: El Modelo Educativo del Colegio Santa María Laura',
      categoria: 'Educación',
      fecha: '20 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Descubre cómo el Colegio Santa María Laura implementa una educación personalizada e integral que desarrolla las capacidades de cada estudiante en Abancay, Apurímac.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Conoce el modelo de educación personalizada e integral del Colegio Santa María Laura en Abancay. Formación completa que desarrolla capacidades académicas, valores y habilidades para la vida.',
      keywords: ['educación personalizada', 'colegio Abancay', 'educación integral', 'colegio privado Apurímac', 'formación estudiantil']
    },
    {
      id: 'aprendizaje-basado-proyectos-abp',
      slug: 'aprendizaje-basado-proyectos-abp-metodologia-educativa',
      titulo: 'Aprendizaje Basado en Proyectos (ABP): Metodología Innovadora en el Aula',
      categoria: 'Metodología',
      fecha: '18 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'El ABP transforma el aprendizaje en el Colegio Santa María Laura. Conoce cómo nuestros estudiantes desarrollan competencias a través de proyectos reales y significativos.',
      autor: 'Departamento Pedagógico',
      metaDescripcion: 'Aprendizaje Basado en Proyectos (ABP) en el Colegio Santa María Laura. Metodología educativa innovadora que desarrolla competencias y habilidades del siglo XXI en estudiantes de Abancay.',
      keywords: ['ABP', 'aprendizaje basado en proyectos', 'metodología educativa', 'colegio innovador Abancay', 'educación moderna']
    },
    {
      id: 'formacion-valores-estudiantes',
      slug: 'formacion-valores-estudiantes-colegio-privado-abancay',
      titulo: 'Formación en Valores: Construyendo Ciudadanos Responsables en Abancay',
      categoria: 'Valores',
      fecha: '16 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'La formación en valores es fundamental en el Colegio Santa María Laura. Descubre cómo desarrollamos virtudes humanas y principios éticos en nuestros estudiantes.',
      autor: 'Área de Formación',
      metaDescripcion: 'Formación en valores en el Colegio Santa María Laura de Abancay. Desarrollo de virtudes humanas, principios éticos y ciudadanía responsable en estudiantes de Apurímac.',
      keywords: ['formación en valores', 'educación en valores', 'colegio católico Abancay', 'valores cristianos', 'ciudadanía responsable']
    },
    {
      id: 'tecnologia-educativa-innovacion',
      slug: 'tecnologia-educativa-innovacion-colegio-santa-maria-laura',
      titulo: 'Tecnología Educativa e Innovación: Preparando Estudiantes para el Futuro Digital',
      categoria: 'Innovación',
      fecha: '14 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'El Colegio Santa María Laura integra tecnología educativa de vanguardia para mejorar el aprendizaje y preparar a los estudiantes para los desafíos del siglo XXI.',
      autor: 'Departamento de Tecnología',
      metaDescripcion: 'Tecnología educativa e innovación en el Colegio Santa María Laura de Abancay. Herramientas digitales, plataformas educativas y metodologías innovadoras para el aprendizaje del siglo XXI.',
      keywords: ['tecnología educativa', 'innovación educativa', 'colegio digital Abancay', 'educación tecnológica', 'plataformas educativas']
    },
    {
      id: 'proyecto-ciencias-innovacion',
      titulo: 'Proyecto de Ciencias: Innovación y Creatividad',
      categoria: 'Proyectos',
      fecha: '15 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Nuestros estudiantes presentaron proyectos que integran tecnología, investigación y solución de problemas reales, demostrando su capacidad innovadora.',
      autor: 'Departamento de Ciencias'
    },
    {
      id: 'semana-cultural-arte',
      titulo: 'Semana Cultural: Arte, Música y Tradición',
      categoria: 'Cultura',
      fecha: '10 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Celebramos la identidad y el talento de nuestros estudiantes en una semana llena de actividades culturales y artísticas.',
      autor: 'Área de Cultura'
    },
    {
      id: 'reconocimientos-academicos-2025',
      titulo: 'Reconocimientos Académicos 2025',
      categoria: 'Reconocimientos',
      fecha: '5 Enero, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Felicitamos a nuestros estudiantes destacados por su esfuerzo, disciplina y excelencia académica durante el año escolar.',
      autor: 'Dirección Académica'
    },
    {
      id: 'campeonato-interescolar-triunfos',
      titulo: 'Campeonato Interescolar: Triunfos y Valores',
      categoria: 'Deportes',
      fecha: '28 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Nuestros equipos deportivos destacaron en competencias interescolares, demostrando disciplina, trabajo en equipo y valores.',
      autor: 'Área de Deportes'
    },
    {
      id: 'implementacion-nuevas-tecnologias',
      titulo: 'Implementación de Nuevas Tecnologías',
      categoria: 'Innovación',
      fecha: '20 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'El colegio continúa innovando con la implementación de nuevas tecnologías educativas para mejorar el aprendizaje.',
      autor: 'Departamento de Tecnología'
    },
    {
      id: 'programa-formacion-valores',
      titulo: 'Programa de Formación en Valores',
      categoria: 'Valores',
      fecha: '15 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Desarrollamos actividades que fortalecen los valores y principios que caracterizan a nuestra comunidad educativa.',
      autor: 'Área de Formación'
    },
    {
      id: 'taller-padres-familia',
      titulo: 'Taller para Padres de Familia: Educación en Casa',
      categoria: 'Formación',
      fecha: '10 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Realizamos un taller especializado para padres sobre cómo apoyar la educación de sus hijos desde el hogar.',
      autor: 'Orientación Familiar'
    },
    {
      id: 'intercambio-cultural',
      titulo: 'Intercambio Cultural con Colegios Internacionales',
      categoria: 'Cultura',
      fecha: '5 Diciembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Nuestros estudiantes participaron en un intercambio cultural que enriqueció su perspectiva global y valores interculturales.',
      autor: 'Relaciones Internacionales'
    },
    {
      id: 'feria-cientifica-2024',
      titulo: 'Feria Científica 2024: Proyectos Destacados',
      categoria: 'Proyectos',
      fecha: '30 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'La feria científica anual mostró el talento y creatividad de nuestros estudiantes en proyectos de investigación.',
      autor: 'Departamento de Ciencias'
    },
    {
      id: 'olimpiadas-matematicas',
      titulo: 'Olimpiadas Matemáticas: Excelencia y Dedication',
      categoria: 'Académico',
      fecha: '25 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Nuestros estudiantes destacaron en las olimpiadas matemáticas regionales, demostrando excelencia académica y dedicación.',
      autor: 'Departamento de Matemáticas'
    },
    {
      id: 'festival-artistico',
      titulo: 'Festival Artístico: Expresión y Creatividad',
      categoria: 'Arte',
      fecha: '20 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'El festival artístico anual mostró el talento creativo de nuestros estudiantes en música, danza, teatro y artes visuales.',
      autor: 'Área de Arte'
    },
    {
      id: 'voluntariado-comunitario',
      titulo: 'Voluntariado Comunitario: Servicio y Solidaridad',
      categoria: 'Valores',
      fecha: '15 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'Nuestros estudiantes participaron en actividades de voluntariado que fortalecen los valores de servicio y solidaridad.',
      autor: 'Área de Formación'
    }
  ];
}
