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

  heroSlides = [
    {
      image: '/assets/hero-1.jpg',
      title: 'Excelencia Académica y Valores Cristianos',
      subtitle: 'Formando líderes del mañana con una educación integral de calidad mundial',
      buttonText: 'Conoce Nuestro Proyecto Educativo',
      link: '/nuestra-institucion'
    },
    {
      image: '/assets/hero-2.jpg',
      title: 'Infraestructura de Vanguardia',
      subtitle: 'Instalaciones modernas diseñadas para potenciar el aprendizaje y la creatividad',
      buttonText: 'Explora Nuestras Instalaciones',
      link: '/infraestructura'
    },
    {
      image: '/assets/hero-3.jpg',
      title: 'Admisión 2026 Abierta',
      subtitle: 'Únete a nuestra comunidad educativa y forma parte de una tradición de excelencia',
      buttonText: 'Iniciar Admisión',
      link: '/admision'
    }
  ];

  experienciaItems = [
    {
      image: '/assets/experiencia-1.jpg',
      title: 'Metodología Innovadora',
      description: 'Aprendizaje activo y colaborativo que desarrolla el pensamiento crítico y la creatividad.'
    },
    {
      image: '/assets/experiencia-2.jpg',
      title: 'Tecnología Educativa',
      description: 'Integración de herramientas tecnológicas de última generación en el proceso de enseñanza.'
    },
    {
      image: '/assets/experiencia-3.jpg',
      title: 'Deportes y Arte',
      description: 'Programas deportivos y artísticos que complementan la formación académica integral.'
    },
    {
      image: '/assets/experiencia-4.jpg',
      title: 'Vida Espiritual',
      description: 'Formación en valores cristianos que guían el desarrollo personal y comunitario.'
    }
  ];

  nivelesEducativos = [
    {
      nombre: 'Inicial',
      badge: '3-5 años',
      image: '/assets/nivel-inicial.jpg',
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
      image: '/assets/nivel-primaria.jpg',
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
      image: '/assets/nivel-secundaria.jpg',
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
    { nombre: 'MINEDU', logo: '/assets/afiliacion-1.png' },
    { nombre: 'Certificación Internacional', logo: '/assets/afiliacion-2.png' },
    { nombre: 'Asociación de Colegios', logo: '/assets/afiliacion-3.png' },
    { nombre: 'Organización Educativa', logo: '/assets/afiliacion-4.png' },
    { nombre: 'Certificación de Calidad', logo: '/assets/afiliacion-5.png' },
    { nombre: 'Red Educativa', logo: '/assets/afiliacion-6.png' }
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
}
