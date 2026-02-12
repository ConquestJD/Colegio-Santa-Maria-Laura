import {
  Component,
  OnDestroy,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
/* Sub-components */
import { HeroVideo } from './components/hero-video/hero-video';
import { SectionSeparator } from './components/section-separator/section-separator';
import { SectionHeader } from './components/section-header/section-header';
import { ExperienciaGrid } from './components/experiencia-grid/experiencia-grid';
import { NivelesGrid } from './components/niveles-grid/niveles-grid';
import { AdmissionBento } from './components/admission-bento/admission-bento';
import { AfiliacionesMarquee } from './components/afiliaciones-marquee/afiliaciones-marquee';

@Component({
  selector: 'app-inicio',
  imports: [
    HeroVideo,
    SectionSeparator,
    SectionHeader,
    ExperienciaGrid,
    NivelesGrid,
    AdmissionBento,
    AfiliacionesMarquee,
  ],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements AfterViewInit, OnDestroy {
  /* ── Welcome section refs ── */
  @ViewChild('welcomeStats') welcomeStats!: ElementRef;
  @ViewChild('welcomeImage') welcomeImage!: ElementRef;
  @ViewChild('welcomeQuote') welcomeQuote!: ElementRef;
  @ViewChild('statNumber1') statNumber1!: ElementRef;
  @ViewChild('statNumber2') statNumber2!: ElementRef;
  @ViewChild('statNumber3') statNumber3!: ElementRef;

  private welcomeObserver: IntersectionObserver | null = null;
  private imageObserver: IntersectionObserver | null = null;
  private quoteObserver: IntersectionObserver | null = null;
  private hasAnimatedStats = false;
  private hasAnimatedImage = false;

  /* ── Admission deadline ── */
  admissionDeadline = '15 de marzo de 2026';

  /* ──────────────────────────────────────────────
     DATA ARRAYS (unchanged content)
     ────────────────────────────────────────────── */
  experienciaItems = [
    {
      image: '/assets/inicio/inicio-metodologia-innovadora.webp',
      title: 'Metodología Innovadora',
      description:
        'Aprendizaje activo y colaborativo que desarrolla el pensamiento crítico y la creatividad.',
    },
    {
      image: '/assets/inicio/inicio-tecnologia-educativa.webp',
      title: 'Tecnología Educativa',
      description:
        'Integración de herramientas tecnológicas de última generación en el proceso de enseñanza.',
    },
    {
      image: '/assets/inicio/inicio-deportes.jpg',
      title: 'Deportes y Arte',
      description:
        'Programas deportivos y artísticos que complementan la formación académica integral.',
    },
    {
      image: '/assets/inicio/inicio-vida-espiritual.jpg',
      title: 'Vida Espiritual',
      description:
        'Formación en valores cristianos que guían el desarrollo personal y comunitario.',
    },
  ];

  nivelesEducativos = [
    {
      nombre: 'Inicial',
      badge: '3-5 años',
      image: '/assets/inicio/inicio-inicial.webp',
      descripcion:
        'Desarrollo integral de habilidades básicas y estimulación temprana en un ambiente seguro y acogedor.',
      features: [
        'Ambientes diseñados para el aprendizaje lúdico',
        'Estimulación temprana especializada',
        'Desarrollo de habilidades sociales',
        'Preparación para la primaria',
      ],
      link: '/niveles/inicial',
    },
    {
      nombre: 'Primaria',
      badge: '6-11 años',
      image: '/assets/inicio/inicio-primaria.webp',
      descripcion:
        'Construcción de bases sólidas en conocimientos fundamentales, valores y habilidades para la vida.',
      features: [
        'Programa académico riguroso',
        'Formación en valores cristianos',
        'Desarrollo de competencias básicas',
        'Preparación para secundaria',
      ],
      link: '/niveles/primaria',
    },
    {
      nombre: 'Secundaria',
      badge: '12-16 años',
      image: '/assets/inicio/inicio-secundaria.webp',
      descripcion:
        'Preparación integral para la universidad y el mundo profesional con excelencia académica.',
      features: [
        'Preparación universitaria avanzada',
        'Orientación vocacional',
        'Programas de liderazgo',
        'Alta tasa de ingreso universitario',
      ],
      link: '/niveles/secundaria',
    },
  ];

  afiliaciones = [
    { nombre: 'DREA Apurímac', logo: '/assets/inicio/afiliaciones/drea-apurimac.png' },
    { nombre: 'Ministerio de Educación de Perú', logo: '/assets/inicio/afiliaciones/logo-minedu.png' },
    { nombre: 'Perú Educa', logo: '/assets/inicio/afiliaciones/peruEducaca1.webp' },
    { nombre: 'UGEL Abancay', logo: '/assets/inicio/afiliaciones/ugel.png' },
    { nombre: 'Cienciano Filial SML', logo: '/assets/inicio/afiliaciones/cienciano-filial-sml-2023.png' },
    { nombre: 'Languages for Future SML', logo: '/assets/inicio/afiliaciones/languages-for-future-sml-2023.png' },
    { nombre: 'Certificación', logo: '/assets/inicio/afiliaciones/images.jpg' },
  ];

  /* ──────────────────────────────────────────────
     LIFECYCLE
     ────────────────────────────────────────────── */
  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      this.setupWelcomeAnimations();
    }
  }

  ngOnDestroy() {
    this.welcomeObserver?.disconnect();
    this.imageObserver?.disconnect();
    this.quoteObserver?.disconnect();
  }

  /* ──────────────────────────────────────────────
     WELCOME SECTION ANIMATIONS
     ────────────────────────────────────────────── */
  private setupWelcomeAnimations() {
    /* Stats counter */
    this.welcomeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimatedStats) {
            this.animateStats();
            this.hasAnimatedStats = true;
            this.welcomeObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '40px' }
    );

    /* Image reveal */
    this.imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimatedImage) {
            entry.target.classList.add('is-visible');
            this.hasAnimatedImage = true;
            this.imageObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '40px' }
    );

    /* Quote reveal */
    this.quoteObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.quoteObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (this.welcomeStats?.nativeElement) {
      this.welcomeObserver.observe(this.welcomeStats.nativeElement);
    }
    if (this.welcomeImage?.nativeElement) {
      this.imageObserver.observe(this.welcomeImage.nativeElement);
    }
    if (this.welcomeQuote?.nativeElement) {
      this.quoteObserver.observe(this.welcomeQuote.nativeElement);
    }
  }

  private animateStats() {
    if (this.statNumber1?.nativeElement) {
      const target = parseInt(
        this.statNumber1.nativeElement.getAttribute('data-target') || '30',
        10
      );
      this.animateCounter(this.statNumber1.nativeElement, 0, target, 2000, '+');
    }

    if (this.statNumber2?.nativeElement) {
      this.statNumber2.nativeElement.textContent = '21 Oct';
      this.statNumber2.nativeElement.classList.add('animate-in');
    }

    if (this.statNumber3?.nativeElement) {
      const target = parseInt(
        this.statNumber3.nativeElement.getAttribute('data-target') || '3',
        10
      );
      this.animateCounter(this.statNumber3.nativeElement, 0, target, 2000);
    }
  }

  private animateCounter(
    el: HTMLElement,
    start: number,
    end: number,
    duration: number,
    prefix = ''
  ) {
    const t0 = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.floor(start + (end - start) * ease);
      el.textContent = prefix ? `${prefix}${value}` : `${value}`;
      el.classList.add('animate-in');

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix ? `${prefix}${end}` : `${end}`;
      }
    };

    requestAnimationFrame(tick);
  }
}
