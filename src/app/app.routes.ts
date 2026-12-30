import { CanMatchFn, Route, Routes } from '@angular/router';
import { ADMISION } from './shared/site-config';

/** Las noticias que no existen siguen de largo hasta la página 404. */
const isKnownPost: CanMatchFn = async (_route, segments) => {
  const { findBlogPost } = await import('./pages/blog/data/blog-posts');
  return findBlogPost(segments[1].path) !== undefined;
};

const notFound: Route = {
  loadComponent: () => import('./pages/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  data: {
    seo: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o cambió de dirección.',
      path: '/404',
      noindex: true,
    },
  },
};

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
    data: {
      seo: {
        fullTitle: 'Colegio Santa María Laura | Abancay, Apurímac',
        title: 'Inicio',
        description:
          'Colegio Santa María Laura en Abancay, Apurímac. Educación inicial, primaria y secundaria con excelencia académica y valores desde 1993.',
        path: '/',
      },
    },
  },
  {
    path: 'historia',
    loadComponent: () => import('./pages/historia/historia').then((m) => m.Historia),
    data: {
      seo: {
        title: 'Historia',
        description:
          'Conoce la historia y trayectoria del Colegio Santa María Laura de Abancay: más de 30 años formando estudiantes con excelencia académica y valores cristianos.',
        path: '/historia',
      },
    },
  },
  {
    path: 'nuestras-metas',
    loadComponent: () => import('./pages/nuestras-metas/nuestras-metas').then((m) => m.NuestrasMetas),
    data: {
      seo: {
        title: 'Misión, Visión y Metas',
        description:
          'Misión, visión y objetivos del Colegio Santa María Laura de Abancay. Una propuesta educativa orientada a la formación integral y la excelencia académica.',
        path: '/nuestras-metas',
      },
    },
  },
  {
    path: 'nuestra-institucion',
    loadComponent: () => import('./pages/nuestra-institucion/nuestra-institucion').then((m) => m.NuestraInstitucion),
    data: {
      seo: {
        title: 'Nuestra Institución',
        description:
          'Descubre la identidad institucional del Colegio Santa María Laura de Abancay: organización, propósito educativo y compromiso con las familias apurimeñas.',
        path: '/nuestra-institucion',
      },
    },
  },
  {
    path: 'elementos-institucionales',
    loadComponent: () => import('./pages/elementos-institucionales/elementos-institucionales').then((m) => m.ElementosInstitucionales),
    data: {
      seo: {
        title: 'Elementos Institucionales',
        description:
          'Símbolos, principios y valores que definen al Colegio Santa María Laura de Abancay, una institución educativa con identidad sólida y formación cristiana.',
        path: '/elementos-institucionales',
      },
    },
  },
  {
    path: 'infraestructura',
    loadComponent: () => import('./pages/infraestructura/infraestructura').then((m) => m.Infraestructura),
    data: {
      seo: {
        title: 'Infraestructura y Campus',
        description:
          'Recorre la moderna infraestructura del Colegio Santa María Laura de Abancay: aulas, laboratorio de cómputo, biblioteca, áreas recreativas y espacios seguros.',
        path: '/infraestructura',
      },
    },
  },
  {
    path: 'niveles/inicial',
    loadComponent: () => import('./pages/niveles/inicial/inicial').then((m) => m.Inicial),
    data: {
      seo: {
        title: 'Nivel Inicial (3 a 5 años)',
        description:
          'Nivel Inicial del Colegio Santa María Laura de Abancay para niños de 3 a 5 años. Estimulación temprana, juego educativo y desarrollo afectivo en ambientes cálidos.',
        path: '/niveles/inicial',
      },
    },
  },
  {
    path: 'niveles/primaria',
    loadComponent: () => import('./pages/niveles/primaria/primaria').then((m) => m.Primaria),
    data: {
      seo: {
        title: 'Nivel Primaria (6 a 11 años)',
        description:
          'Nivel Primaria del Colegio Santa María Laura de Abancay. Base académica sólida, hábitos de estudio y formación en valores de 1° a 6° grado.',
        path: '/niveles/primaria',
      },
    },
  },
  {
    path: 'niveles/secundaria',
    loadComponent: () => import('./pages/niveles/secundaria/secundaria').then((m) => m.Secundaria),
    data: {
      seo: {
        title: 'Nivel Secundaria (12 a 16 años)',
        description:
          'Nivel Secundaria del Colegio Santa María Laura de Abancay. Preparación preuniversitaria, rigor académico y acompañamiento vocacional de 1° a 5° año.',
        path: '/niveles/secundaria',
      },
    },
  },
  {
    path: 'educacion-formativa',
    loadComponent: () => import('./pages/educacion-formativa/educacion-formativa').then((m) => m.EducacionFormativa),
    data: {
      seo: {
        title: 'Educación Formativa',
        description:
          'Propuesta de educación formativa del Colegio Santa María Laura de Abancay: una formación integral que combina lo académico, lo humano y lo espiritual.',
        path: '/educacion-formativa',
      },
    },
  },
  {
    path: 'educacion-diferenciada',
    loadComponent: () => import('./pages/educacion-diferenciada/educacion-diferenciada').then((m) => m.EducacionDiferenciada),
    data: {
      seo: {
        title: 'Educación Diferenciada',
        description:
          'Educación diferenciada y personalizada en el Colegio Santa María Laura de Abancay, atendiendo el ritmo y las necesidades de cada estudiante.',
        path: '/educacion-diferenciada',
      },
    },
  },
  {
    path: 'formacion-de-valores',
    loadComponent: () => import('./pages/formacion-de-valores/formacion-de-valores').then((m) => m.FormacionDeValores),
    data: {
      seo: {
        title: 'Formación en Valores',
        description:
          'Formación en valores cristianos en el Colegio Santa María Laura de Abancay. Educamos personas íntegras, responsables y comprometidas con su comunidad.',
        path: '/formacion-de-valores',
      },
    },
  },
  {
    path: 'formacion-de-familia',
    loadComponent: () => import('./pages/formacion-de-familia/formacion-de-familia').then((m) => m.FormacionDeFamilia),
    data: {
      seo: {
        title: 'Formación de Familia',
        description:
          'Escuela de padres y formación de familia en el Colegio Santa María Laura de Abancay. Acompañamos a las familias en la educación integral de sus hijos.',
        path: '/formacion-de-familia',
      },
    },
  },
  {
    path: 'psicopedagogica',
    loadComponent: () => import('./pages/psicopedagogica/psicopedagogica').then((m) => m.Psicopedagogica),
    data: {
      seo: {
        title: 'Área Psicopedagógica',
        description:
          'Servicio psicopedagógico del Colegio Santa María Laura de Abancay: soporte emocional, cognitivo y de aprendizaje para el bienestar de cada estudiante.',
        path: '/psicopedagogica',
      },
    },
  },
  {
    path: 'biblioteca',
    loadComponent: () => import('./pages/biblioteca/biblioteca').then((m) => m.Biblioteca),
    data: {
      seo: {
        title: 'Biblioteca Escolar',
        description:
          'Biblioteca del Colegio Santa María Laura de Abancay: un espacio moderno de estudio, lectura e investigación que fomenta el hábito lector en los estudiantes.',
        path: '/biblioteca',
      },
    },
  },
  {
    path: 'comedor',
    loadComponent: () => import('./pages/comedor/comedor').then((m) => m.Comedor),
    data: {
      seo: {
        title: 'Comedor Escolar',
        description:
          'Comedor escolar del Colegio Santa María Laura de Abancay con alimentación balanceada y ambientes seguros que cuidan la salud de los estudiantes.',
        path: '/comedor',
      },
    },
  },
  {
    path: 'admision',
    loadComponent: () => import('./pages/admision/admision').then((m) => m.Admision),
    data: {
      seo: {
        title: `Admisión ${ADMISION.anio} · Vacantes`,
        description:
          `Admisión ${ADMISION.anio} en el Colegio Santa María Laura de Abancay. Conoce vacantes, requisitos, pensiones, beneficios y proceso de matrícula para inicial, primaria y secundaria.`,
        path: '/admision',
      },
    },
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
    data: {
      seo: {
        title: 'Blog y Noticias',
        description:
          'Noticias, actividades y vida institucional del Colegio Santa María Laura de Abancay. Conoce los logros, efemérides y experiencias de nuestra comunidad educativa.',
        path: '/blog',
      },
    },
  },
  {
    path: 'blog/:id',
    canMatch: [isKnownPost],
    loadComponent: () =>
      import('./pages/blog-seleccionado/blog-seleccionado').then((m) => m.BlogSeleccionado),
  },
  {
    path: 'privacidad',
    loadComponent: () => import('./pages/privacidad/privacidad').then((m) => m.Privacidad),
    data: {
      seo: {
        title: 'Privacidad',
        description:
          'Qué datos recibe el Colegio Santa María Laura de Abancay cuando visitas su web o le escribes, para qué los usa y cómo pedir que se corrijan o se borren.',
        path: '/privacidad',
      },
    },
  },
  // Se pregenera como /404/index.html, que es lo que sirve public/.htaccess con código 404.
  { ...notFound, path: '404' },
  { ...notFound, path: '**' },
];
