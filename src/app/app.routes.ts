import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Historia } from './pages/historia/historia';
import { NuestrasMetas } from './pages/nuestras-metas/nuestras-metas';
import { Principios } from './pages/principios/principios';
import { ElementosInstitucionales } from './pages/elementos-institucionales/elementos-institucionales';
import { Infraestructura } from './pages/infraestructura/infraestructura';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'historia', component: Historia },
  { path: 'nuestras-metas', component: NuestrasMetas },
  { path: 'principios', component: Principios },
  { path: 'elementos-institucionales', component: ElementosInstitucionales },
  { path: 'infraestructura', component: Infraestructura },
  { path: '**', redirectTo: '' }
];
