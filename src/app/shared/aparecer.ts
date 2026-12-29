import { DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Muestra cada `.js-reveal` del componente cuando entra en pantalla (los estilos están en
 * styles.css). Se llama desde el constructor.
 */
export function aparecerAlBajar(): void {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    );
    host.querySelectorAll('.js-reveal').forEach((el) => observer.observe(el));
    destroyRef.onDestroy(() => observer.disconnect());
  });
}
