import { Routes } from '@angular/router';
import { ADMISION } from './shared/site-config';
import { Inicio } from './pages/inicio/inicio';
import { Historia } from './pages/historia/historia';
import { NuestrasMetas } from './pages/nuestras-metas/nuestras-metas';
import { ElementosInstitucionales } from './pages/elementos-institucionales/elementos-institucionales';
import { Infraestructura } from './pages/infraestructura/infraestructura';
import { Inicial } from './pages/niveles/inicial/inicial';
import { Primaria } from './pages/niveles/primaria/primaria';
import { Secundaria } from './pages/niveles/secundaria/secundaria';
import { EducacionFormativa } from './pages/educacion-formativa/educacion-formativa';
import { EducacionDiferenciada } from './pages/educacion-diferenciada/educacion-diferenciada';
import { FormacionDeValores } from './pages/formacion-de-valores/formacion-de-valores';
import { FormacionDeFamilia } from './pages/formacion-de-familia/formacion-de-familia';
import { Psicopedagogica } from './pages/psicopedagogica/psicopedagogica';
import { Biblioteca } from './pages/biblioteca/biblioteca';
import { Comedor } from './pages/comedor/comedor';
import { Admision } from './pages/admision/admision';
import { Blog } from './pages/blog/blog';
import { BlogSeleccionado } from './pages/blog-seleccionado/blog-seleccionado';
import { NuestraInstitucion } from './pages/nuestra-institucion/nuestra-institucion';

export const routes: Routes = [
  {
    path: '',
    component: Inicio,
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
    component: Historia,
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
    component: NuestrasMetas,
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
    component: NuestraInstitucion,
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
    component: ElementosInstitucionales,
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
    component: Infraestructura,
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
    component: Inicial,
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
    component: Primaria,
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
    component: Secundaria,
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
    component: EducacionFormativa,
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
    component: EducacionDiferenciada,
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
    component: FormacionDeValores,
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
    component: FormacionDeFamilia,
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
    component: Psicopedagogica,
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
    component: Biblioteca,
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
    component: Comedor,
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
    component: Admision,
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
    component: Blog,
    data: {
      seo: {
        title: 'Blog y Noticias',
        description:
          'Noticias, actividades y vida institucional del Colegio Santa María Laura de Abancay. Conoce los logros, efemérides y experiencias de nuestra comunidad educativa.',
        path: '/blog',
      },
    },
  },
  { path: 'blog/:id', component: BlogSeleccionado },
  { path: '**', redirectTo: '' },
];
