import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

/** Proveedores comunes a todos los tests (angular.json → test → providersFile). */
export default [provideRouter([]), provideNoopAnimations()];
