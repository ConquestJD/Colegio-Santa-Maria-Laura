import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  NavigationError,
  provideRouter,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

/**
 * Tras publicar una versión nueva, quien tenga la web abierta pide archivos que ya no
 * existen al cambiar de página. En ese caso se carga la página completa desde el servidor.
 */
function reloadOnMissingChunk(event: NavigationError): void {
  const message = String((event.error as Error | undefined)?.message ?? event.error);
  const isMissingChunk = /dynamically imported module|importing a module script failed/i.test(message);
  if (isMissingChunk && event.id > 1) window.location.assign(event.url);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Activa los eventos Scroll; quien mueve la página es App.
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled' }),
      // La animación entre páginas está en styles.css («CAMBIO DE PÁGINA»).
      withViewTransitions({ skipInitialTransition: true }),
      withNavigationErrorHandler(reloadOnMissingChunk)
    ),
    provideClientHydration(withEventReplay())
  ]
};
