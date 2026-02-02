import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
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
export class Blog implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('introduccionText') introduccionText!: ElementRef;
  @ViewChild('introduccionImage') introduccionImage!: ElementRef;
  @ViewChildren('blogCard') blogCards!: QueryList<ElementRef>;
  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef>;
  @ViewChild('ctaCard') ctaCard!: ElementRef;

  private introduccionTextObserver: IntersectionObserver | null = null;
  private introduccionImageObserver: IntersectionObserver | null = null;
  private blogCardsObserver: IntersectionObserver | null = null;
  private galleryItemsObserver: IntersectionObserver | null = null;
  private ctaCardObserver: IntersectionObserver | null = null;
  private hasAnimatedIntroduccionText = false;
  private hasAnimatedIntroduccionImage = false;
  private animatedBlogCards = new Set<number>();
  private animatedGalleryItems = new Set<number>();
  private hasAnimatedCtaCard = false;
  private lastScrollY = 0;
  private isScrollingDown = true;

  blogPosts: BlogPost[] = [
    {
      id: 'dia-internacional-educacion',
      slug: 'dia-internacional-educacion-24-enero',
      titulo: 'Día Internacional de la Educación - 24 de Enero',
      categoria: 'Efemérides',
      fecha: '24 Enero, 2025',
      imagen: '/assets/blog/dia_internacional_de_la_educacion.jpg',
      excerpt: 'El Colegio Santa María Laura se une a la celebración mundial del Día Internacional de la Educación, reafirmando nuestro compromiso con una educación de calidad, inclusiva y equitativa.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Celebración del Día Internacional de la Educación en el Colegio Santa María Laura de Abancay. Compromiso con educación de calidad, inclusiva y equitativa para todos los estudiantes.',
      keywords: ['día internacional educación', 'educación calidad', 'colegio Abancay', 'educación inclusiva']
    },
    {
      id: 'segundo-dia-logro',
      slug: 'segundo-dia-logro-colegio-santa-maria-laura',
      titulo: '2do Día del Logro: Celebrando los Aprendizajes de Nuestros Estudiantes',
      categoria: 'Eventos',
      fecha: '15 Diciembre, 2024',
      imagen: '/assets/blog/2_dia_del_logro.jpg',
      excerpt: 'El Segundo Día del Logro fue una jornada especial donde nuestros estudiantes demostraron sus aprendizajes, proyectos y competencias desarrolladas durante el año escolar.',
      autor: 'Dirección Académica',
      metaDescripcion: 'Segundo Día del Logro en el Colegio Santa María Laura. Celebración de aprendizajes, proyectos y competencias desarrolladas por nuestros estudiantes durante el año escolar.',
      keywords: ['día del logro', 'aprendizajes', 'proyectos estudiantiles', 'colegio Abancay']
    },
    {
      id: 'campana-navidad-laureana-solidaria',
      slug: 'campana-navidad-laureana-solidaria',
      titulo: 'Campaña Navidad Laureana Solidaria: Compartiendo Alegría y Esperanza',
      categoria: 'Valores',
      fecha: '20 Diciembre, 2024',
      imagen: '/assets/blog/campana_navidad_laureana_solidaria.jpg',
      excerpt: 'Nuestra comunidad educativa se unió en la Campaña Navidad Laureana Solidaria, llevando alegría, esperanza y apoyo a familias necesitadas de nuestra comunidad.',
      autor: 'Área de Formación',
      metaDescripcion: 'Campaña Navidad Laureana Solidaria del Colegio Santa María Laura. Iniciativa solidaria que lleva alegría y apoyo a familias necesitadas de Abancay durante la Navidad.',
      keywords: ['navidad solidaria', 'valores', 'solidaridad', 'colegio Abancay', 'ayuda social']
    },
    {
      id: 'conmemoracion-batalla-ayacucho',
      slug: 'conmemoracion-batalla-ayacucho',
      titulo: 'Conmemoración de la Batalla de Ayacucho: Honrando Nuestra Historia',
      categoria: 'Efemérides',
      fecha: '9 Diciembre, 2024',
      imagen: '/assets/blog/conmemoracion_batalla_ayacucho.jpg',
      excerpt: 'Conmemoramos la Batalla de Ayacucho, fecha histórica que marcó la independencia de América. Nuestros estudiantes reflexionaron sobre el valor, la libertad y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
      metaDescripcion: 'Conmemoración de la Batalla de Ayacucho en el Colegio Santa María Laura. Reflexión sobre la historia, la independencia y los valores patrios en nuestros estudiantes.',
      keywords: ['batalla ayacucho', 'independencia', 'historia perú', 'efemérides', 'colegio Abancay']
    },
    {
      id: 'dia-inmaculada-concepcion',
      slug: 'dia-inmaculada-concepcion',
      titulo: 'Día de la Inmaculada Concepción: Celebrando Nuestra Fe',
      categoria: 'Religioso',
      fecha: '8 Diciembre, 2024',
      imagen: '/assets/blog/dia_de_la_inmaculada_concepcion.jpg',
      excerpt: 'Celebramos el Día de la Inmaculada Concepción, una fecha especial en nuestro calendario que nos invita a reflexionar sobre los valores cristianos y la fe que guía nuestra institución.',
      autor: 'Área de Formación Religiosa',
      metaDescripcion: 'Celebración del Día de la Inmaculada Concepción en el Colegio Santa María Laura. Reflexión sobre valores cristianos y la fe que caracteriza nuestra institución educativa.',
      keywords: ['inmaculada concepción', 'valores cristianos', 'fe', 'colegio católico Abancay']
    },
    {
      id: 'batalla-tarapaca',
      slug: 'batalla-tarapaca',
      titulo: 'Batalla de Tarapacá: Recordando el Heroísmo Peruano',
      categoria: 'Efemérides',
      fecha: '27 Noviembre, 2024',
      imagen: '/assets/blog/batalla_tarapaca.jpg',
      excerpt: 'Conmemoramos la Batalla de Tarapacá, recordando el heroísmo y valentía de nuestros héroes peruanos. Una oportunidad para fortalecer el amor patrio y la identidad nacional.',
      autor: 'Área de Ciencias Sociales',
      metaDescripcion: 'Conmemoración de la Batalla de Tarapacá en el Colegio Santa María Laura. Reflexión sobre el heroísmo peruano y el fortalecimiento de la identidad nacional.',
      keywords: ['batalla tarapacá', 'heroísmo peruano', 'historia perú', 'efemérides', 'colegio Abancay']
    },
    {
      id: 'dia-derechos-nino',
      slug: 'dia-derechos-nino',
      titulo: 'Día de los Derechos del Niño: Protegiendo y Promoviendo los Derechos de la Infancia',
      categoria: 'Efemérides',
      fecha: '20 Noviembre, 2024',
      imagen: '/assets/blog/dia_de_los_derechos_del_nino.jpg',
      excerpt: 'Celebramos el Día de los Derechos del Niño, promoviendo la conciencia sobre los derechos fundamentales de la infancia y la importancia de proteger y respetar a todos los niños.',
      autor: 'Área de Formación',
      metaDescripcion: 'Celebración del Día de los Derechos del Niño en el Colegio Santa María Laura. Promoción de los derechos fundamentales de la infancia y protección de los niños.',
      keywords: ['derechos del niño', 'infancia', 'protección infantil', 'colegio Abancay', 'derechos humanos']
    },
    {
      id: 'dia-educacion-primaria',
      slug: 'dia-educacion-primaria',
      titulo: 'Día de la Educación Primaria: Reconociendo la Base de la Formación',
      categoria: 'Efemérides',
      fecha: '17 Noviembre, 2024',
      imagen: '/assets/blog/dia_educacion_primaria.jpg',
      excerpt: 'Celebramos el Día de la Educación Primaria, reconociendo la importancia fundamental de esta etapa educativa como base sólida para el desarrollo integral de nuestros estudiantes.',
      autor: 'Nivel Primaria',
      metaDescripcion: 'Celebración del Día de la Educación Primaria en el Colegio Santa María Laura. Reconocimiento de la importancia de la educación primaria como base del desarrollo integral.',
      keywords: ['educación primaria', 'nivel primaria', 'formación integral', 'colegio Abancay']
    },
    {
      id: 'dia-internacional-violencia-acoso-escolar',
      slug: 'dia-internacional-violencia-acoso-escolar',
      titulo: 'Día Internacional contra la Violencia y el Acoso Escolar: Construyendo Ambientes Seguros',
      categoria: 'Efemérides',
      fecha: '5 Noviembre, 2024',
      imagen: '/assets/blog/dia_contra_violencia_acoso_escolar.jpg',
      excerpt: 'En el Día Internacional contra la Violencia y el Acoso Escolar, reafirmamos nuestro compromiso de crear ambientes seguros, respetuosos e inclusivos para todos nuestros estudiantes.',
      autor: 'Área de Convivencia Escolar',
      metaDescripcion: 'Día Internacional contra la Violencia y el Acoso Escolar en el Colegio Santa María Laura. Compromiso con ambientes seguros, respetuosos e inclusivos para todos los estudiantes.',
      keywords: ['violencia escolar', 'acoso escolar', 'convivencia escolar', 'ambiente seguro', 'colegio Abancay']
    },
    {
      id: 'aniversario-151-abancay',
      slug: 'aniversario-151-abancay',
      titulo: 'Feliz 151 Aniversario Querida Ciudad de Abancay',
      categoria: 'Efemérides',
      fecha: '3 Noviembre, 2024',
      imagen: '/assets/blog/feliz_151_aniversario_abancay.jpg',
      excerpt: 'Celebramos con orgullo el 151 aniversario de nuestra querida ciudad de Abancay. Nuestros estudiantes participaron en actividades que honran la historia y cultura de nuestra ciudad.',
      autor: 'Dirección',
      metaDescripcion: 'Celebración del 151 aniversario de Abancay en el Colegio Santa María Laura. Actividades que honran la historia y cultura de nuestra querida ciudad.',
      keywords: ['aniversario Abancay', 'ciudad Abancay', 'historia Abancay', 'cultura Apurímac', 'colegio Abancay']
    },
    {
      id: 'importancia-comer-familia',
      slug: 'importancia-comer-familia',
      titulo: 'La Importancia de Comer en Familia: Fortaleciendo Vínculos y Valores',
      categoria: 'Formación',
      fecha: '28 Octubre, 2024',
      imagen: '/assets/blog/importancia_comer_en_familia.jpg',
      excerpt: 'Reflexionamos sobre la importancia de compartir las comidas en familia, un momento valioso que fortalece vínculos afectivos, transmite valores y crea recuerdos duraderos.',
      autor: 'Orientación Familiar',
      metaDescripcion: 'La importancia de comer en familia según el Colegio Santa María Laura. Cómo las comidas familiares fortalecen vínculos, transmiten valores y crean recuerdos duraderos.',
      keywords: ['comer en familia', 'valores familiares', 'vínculos familiares', 'formación familiar', 'colegio Abancay']
    },
    {
      id: 'dia-todos-santos',
      slug: 'dia-todos-santos',
      titulo: 'Día de Todos los Santos: Recordando a Nuestros Seres Queridos',
      categoria: 'Religioso',
      fecha: '1 Noviembre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'En el Día de Todos los Santos, recordamos y honramos a nuestros seres queridos que han partido, reflexionando sobre la vida, la memoria y los valores que nos legaron.',
      autor: 'Área de Formación Religiosa',
      metaDescripcion: 'Celebración del Día de Todos los Santos en el Colegio Santa María Laura. Reflexión sobre la vida, la memoria y los valores que nos legaron nuestros seres queridos.',
      keywords: ['día todos los santos', 'tradición', 'valores', 'colegio católico Abancay']
    },
    {
      id: 'serenata-laureana',
      slug: 'serenata-laureana',
      titulo: 'Serenata Laureana: Una Noche de Música, Arte y Tradición',
      categoria: 'Eventos',
      fecha: '25 Octubre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'La Serenata Laureana fue una noche especial llena de música, arte y tradición. Nuestros estudiantes demostraron su talento artístico en una celebración que unió a toda la comunidad educativa.',
      autor: 'Área de Cultura',
      metaDescripcion: 'Serenata Laureana del Colegio Santa María Laura. Noche especial de música, arte y tradición donde nuestros estudiantes demuestran su talento artístico.',
      keywords: ['serenata', 'música', 'arte', 'tradición', 'eventos culturales', 'colegio Abancay']
    },
    {
      id: 'aniversario-32-colegio',
      slug: 'aniversario-32-colegio-21-octubre-2025',
      titulo: 'Feliz Aniversario Querido Colegio: 32 Años - 21 de Octubre 2025',
      categoria: 'Efemérides',
      fecha: '21 Octubre, 2025',
      imagen: '/assets/nuestras-metas/nuestras-metas-2.jpg',
      excerpt: 'Celebramos con gran alegría el 32 aniversario de nuestro querido Colegio Santa María Laura. Tres décadas formando estudiantes íntegros, responsables y comprometidos con la excelencia.',
      autor: 'Dirección',
      metaDescripcion: 'Celebración del 32 aniversario del Colegio Santa María Laura de Abancay. Tres décadas formando estudiantes íntegros, responsables y comprometidos con la excelencia.',
      keywords: ['aniversario colegio', '32 años', 'colegio Santa María Laura', 'Abancay', 'historia institucional']
    },
    {
      id: 'dia-mundial-salud-mental',
      slug: 'dia-mundial-salud-mental',
      titulo: 'Día Mundial de la Salud Mental: Cuidando el Bienestar Integral',
      categoria: 'Efemérides',
      fecha: '10 Octubre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-1.jpg',
      excerpt: 'En el Día Mundial de la Salud Mental, reflexionamos sobre la importancia del bienestar emocional y psicológico de nuestros estudiantes, promoviendo espacios de apoyo y acompañamiento.',
      autor: 'Área Psicopedagógica',
      metaDescripcion: 'Día Mundial de la Salud Mental en el Colegio Santa María Laura. Promoción del bienestar emocional y psicológico de nuestros estudiantes.',
      keywords: ['salud mental', 'bienestar emocional', 'psicopedagogía', 'colegio Abancay', 'apoyo estudiantil']
    },
    {
      id: 'conmemoracion-combate-angamos',
      slug: 'conmemoracion-combate-angamos',
      titulo: 'Conmemoración del Combate de Angamos: Honrando a Nuestros Héroes Navales',
      categoria: 'Efemérides',
      fecha: '8 Octubre, 2024',
      imagen: '/assets/nuestras-metas/nuestras-metas-3.png',
      excerpt: 'Conmemoramos el Combate de Angamos, recordando el heroísmo del Almirante Miguel Grau y todos los héroes navales peruanos que defendieron nuestra patria con honor y valentía.',
      autor: 'Área de Ciencias Sociales',
      metaDescripcion: 'Conmemoración del Combate de Angamos en el Colegio Santa María Laura. Homenaje al Almirante Miguel Grau y los héroes navales peruanos.',
      keywords: ['combate angamos', 'Miguel Grau', 'héroes navales', 'historia perú', 'efemérides', 'colegio Abancay']
    }
  ];

  ngOnInit() {}

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      this.setupScrollAnimations();
    }
  }

  ngOnDestroy() {
    if (this.introduccionTextObserver) {
      this.introduccionTextObserver.disconnect();
    }
    if (this.introduccionImageObserver) {
      this.introduccionImageObserver.disconnect();
    }
    if (this.blogCardsObserver) {
      this.blogCardsObserver.disconnect();
    }
    if (this.galleryItemsObserver) {
      this.galleryItemsObserver.disconnect();
    }
    if (this.ctaCardObserver) {
      this.ctaCardObserver.disconnect();
    }
  }

  setupScrollAnimations() {
    if (typeof window === 'undefined') {
      return;
    }

    this.lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      this.isScrollingDown = currentScrollY >= this.lastScrollY;
      this.lastScrollY = currentScrollY;

      if (!this.isScrollingDown) {
        const introduccionTextRect = this.introduccionText?.nativeElement?.getBoundingClientRect();
        const introduccionImageRect = this.introduccionImage?.nativeElement?.getBoundingClientRect();
        
        if (introduccionTextRect && introduccionTextRect.bottom < 0) {
          this.hasAnimatedIntroduccionText = false;
          this.resetIntroduccionText();
        }
        if (introduccionImageRect && introduccionImageRect.bottom < 0) {
          this.hasAnimatedIntroduccionImage = false;
          this.resetIntroduccionImage();
        }

        this.blogCards.forEach((card) => {
          const cardRect = card.nativeElement?.getBoundingClientRect();
          if (cardRect && cardRect.bottom < 0) {
            const cardIndex = parseInt(card.nativeElement.getAttribute('data-index') || '0');
            this.animatedBlogCards.delete(cardIndex);
            card.nativeElement.classList.remove('fade-in-left', 'fade-in-up', 'fade-in-right');
          }
        });

        this.galleryItems.forEach((item) => {
          const itemRect = item.nativeElement?.getBoundingClientRect();
          if (itemRect && itemRect.bottom < 0) {
            const itemIndex = parseInt(item.nativeElement.getAttribute('data-index') || '0');
            this.animatedGalleryItems.delete(itemIndex);
            item.nativeElement.classList.remove('fade-in-left', 'fade-in-right', 'fade-in-up');
          }
        });

        const ctaCardRect = this.ctaCard?.nativeElement?.getBoundingClientRect();
        if (ctaCardRect && ctaCardRect.bottom < 0) {
          this.hasAnimatedCtaCard = false;
          this.resetCtaCard();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observer para introduccion section
    this.introduccionTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedIntroduccionText) {
              if (!this.hasAnimatedIntroduccionText && entry.target === this.introduccionText?.nativeElement) {
                this.animateIntroduccionText();
                this.hasAnimatedIntroduccionText = true;
              }
              if (!this.hasAnimatedIntroduccionImage && entry.target === this.introduccionImage?.nativeElement) {
                this.animateIntroduccionImage();
                this.hasAnimatedIntroduccionImage = true;
              }
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '50px'
      }
    );

    if (this.introduccionText?.nativeElement) {
      this.introduccionTextObserver.observe(this.introduccionText.nativeElement);
    }
    if (this.introduccionImage?.nativeElement) {
      this.introduccionTextObserver.observe(this.introduccionImage.nativeElement);
    }

    // Observer para blog cards
    this.blogCardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedBlogCards.has(cardIndex)) {
              if (!this.animatedBlogCards.has(cardIndex)) {
                this.animateBlogCard(entry.target as HTMLElement, cardIndex);
                this.animatedBlogCards.add(cardIndex);
              }
            }
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '50px'
      }
    );

    this.blogCards.changes.subscribe(() => {
      this.blogCards.forEach((card) => {
        if (card.nativeElement && this.blogCardsObserver) {
          this.blogCardsObserver.observe(card.nativeElement);
        }
      });
    });

    if (this.blogCards.length > 0) {
      this.blogCards.forEach((card) => {
        if (card.nativeElement && this.blogCardsObserver) {
          this.blogCardsObserver.observe(card.nativeElement);
        }
      });
    }

    // Observer para gallery items
    this.galleryItemsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            if (this.isScrollingDown || !this.animatedGalleryItems.has(itemIndex)) {
              if (!this.animatedGalleryItems.has(itemIndex)) {
                this.animateGalleryItem(entry.target as HTMLElement, itemIndex);
                this.animatedGalleryItems.add(itemIndex);
              }
            }
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '50px'
      }
    );

    this.galleryItems.changes.subscribe(() => {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    });

    if (this.galleryItems.length > 0) {
      this.galleryItems.forEach((item) => {
        if (item.nativeElement && this.galleryItemsObserver) {
          this.galleryItemsObserver.observe(item.nativeElement);
        }
      });
    }

    // Observer para cta card
    this.ctaCardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (this.isScrollingDown || !this.hasAnimatedCtaCard) {
              if (!this.hasAnimatedCtaCard) {
                this.animateCtaCard();
                this.hasAnimatedCtaCard = true;
              }
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '50px'
      }
    );

    if (this.ctaCard?.nativeElement) {
      this.ctaCardObserver.observe(this.ctaCard.nativeElement);
    }
  }

  animateIntroduccionText() {
    if (this.introduccionText?.nativeElement) {
      this.introduccionText.nativeElement.classList.add('fade-in-left');
    }
  }

  resetIntroduccionText() {
    if (this.introduccionText?.nativeElement) {
      this.introduccionText.nativeElement.classList.remove('fade-in-left');
    }
  }

  animateIntroduccionImage() {
    if (this.introduccionImage?.nativeElement) {
      this.introduccionImage.nativeElement.classList.add('fade-in-right');
    }
  }

  resetIntroduccionImage() {
    if (this.introduccionImage?.nativeElement) {
      this.introduccionImage.nativeElement.classList.remove('fade-in-right');
    }
  }

  animateBlogCard(card: HTMLElement, index: number) {
    // Primera card (featured): fade-in-up, resto: alternar fade-in-left y fade-in-right
    if (index === 0) {
      card.classList.add('fade-in-up');
    } else if (index % 2 === 1) {
      card.classList.add('fade-in-left');
    } else {
      card.classList.add('fade-in-right');
    }
  }

  animateGalleryItem(item: HTMLElement, index: number) {
    // Alternar animaciones: fade-in-left para pares, fade-in-right para impares
    if (index % 2 === 0) {
      item.classList.add('fade-in-left');
    } else {
      item.classList.add('fade-in-right');
    }
  }

  animateCtaCard() {
    if (this.ctaCard?.nativeElement) {
      this.ctaCard.nativeElement.classList.add('fade-in-up');
    }
  }

  resetCtaCard() {
    if (this.ctaCard?.nativeElement) {
      this.ctaCard.nativeElement.classList.remove('fade-in-up');
    }
  }
}
