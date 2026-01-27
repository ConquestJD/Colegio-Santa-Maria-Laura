import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit, OnDestroy {
  currentSlide = 0;
  private slideInterval: any;

  hoveredNivelIndex: number | null = null;

  heroSlides = [
    {
      image: '/assets/inicio/hero/hero1.jpg',
      title: 'Excelencia Académica y Valores Cristianos',
      subtitle: 'Formando líderes del mañana con una educación integral de calidad mundial',
      buttonText: 'Conoce Nuestro Proyecto Educativo',
      link: '/nuestra-institucion'
    },
    {
      image: '/assets/inicio/hero/hero2.jpg',
      title: 'Admisión 2026 Abierta',
      subtitle: 'Únete a nuestra comunidad educativa y forma parte de una tradición de excelencia',
      buttonText: 'Iniciar Admisión',
      link: '/admision'
    }
  ];

  experienciaItems = [
    {
      image: '/assets/inicio/inicio-metodologia-innovadora.webp',
      title: 'Metodología Innovadora',
      description: 'Aprendizaje activo y colaborativo que desarrolla el pensamiento crítico y la creatividad.'
    },
    {
      image: '/assets/inicio/inicio-tecnologia-educativa.webp',
      title: 'Tecnología Educativa',
      description: 'Integración de herramientas tecnológicas de última generación en el proceso de enseñanza.'
    },
    {
      image: '/assets/inicio/inicio-deportes.jpg',
      title: 'Deportes y Arte',
      description: 'Programas deportivos y artísticos que complementan la formación académica integral.'
    },
    {
      image: '/assets/inicio/inicio-vida-espiritual.jpg',
      title: 'Vida Espiritual',
      description: 'Formación en valores cristianos que guían el desarrollo personal y comunitario.'
    }
  ];

  nivelesEducativos = [
    {
      nombre: 'Inicial',
      badge: '3-5 años',
      image: '/assets/inicio/inicio-inicial.webp',
      descripcion: 'Desarrollo integral de habilidades básicas y estimulación temprana en un ambiente seguro y acogedor.',
      features: [
        'Ambientes diseñados para el aprendizaje lúdico',
        'Estimulación temprana especializada',
        'Desarrollo de habilidades sociales',
        'Preparación para la primaria'
      ],
      link: '/niveles/inicial'
    },
    {
      nombre: 'Primaria',
      badge: '6-11 años',
      image: '/assets/inicio/inicio-primaria.webp',
      descripcion: 'Construcción de bases sólidas en conocimientos fundamentales, valores y habilidades para la vida.',
      features: [
        'Programa académico riguroso',
        'Formación en valores cristianos',
        'Desarrollo de competencias básicas',
        'Preparación para secundaria'
      ],
      link: '/niveles/primaria'
    },
    {
      nombre: 'Secundaria',
      badge: '12-16 años',
      image: '/assets/inicio/inicio-secundaria.webp',
      descripcion: 'Preparación integral para la universidad y el mundo profesional con excelencia académica.',
      features: [
        'Preparación universitaria avanzada',
        'Orientación vocacional',
        'Programas de liderazgo',
        'Alta tasa de ingreso universitario'
      ],
      link: '/niveles/secundaria'
    }
  ];

  afiliaciones = [
    { nombre: 'DREA Apurímac', logo: '/assets/inicio/afiliaciones/drea-apurimac.png' },
    { nombre: 'Ministerio de Educación de Perú', logo: '/assets/inicio/afiliaciones/logo-minedu.png' },
    { nombre: 'Perú Educa', logo: '/assets/inicio/afiliaciones/peruEducaca1.webp' },
    { nombre: 'UGEL Abancay', logo: '/assets/inicio/afiliaciones/ugel.png' },
    { nombre: 'Cienciano Filial SML', logo: '/assets/inicio/afiliaciones/cienciano-filial-sml-2023.png' },
    { nombre: 'Languages for Future SML', logo: '/assets/inicio/afiliaciones/languages-for-future-sml-2023.png' },
    { nombre: 'Certificación', logo: '/assets/inicio/afiliaciones/images.jpg' }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Cambia cada 5 segundos
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }

  previousSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    // Reiniciar el auto-slide
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    this.startAutoSlide();
  }

  onNivelEnter(index: number): void {
    this.hoveredNivelIndex = index;
  }

  onNivelLeave(): void {
    this.hoveredNivelIndex = null;
  }
}
