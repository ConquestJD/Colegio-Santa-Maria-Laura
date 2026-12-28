/**
 * Desplaza hasta una sección de la página actual.
 * Un simple href="#id" no sirve aquí: con <base href="/"> el navegador lo
 * resuelve como "/#id" y lleva a la portada.
 */
export function scrollToSection(event: MouseEvent, id: string): void {
  // Ctrl/Cmd/Shift + clic: dejar que el navegador abra el enlace en otra pestaña.
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;

  const target = document.getElementById(id);
  if (!target) return;

  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}
