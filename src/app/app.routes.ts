import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Historia } from './pages/historia/historia';
import { NuestrasMetas } from './pages/nuestras-metas/nuestras-metas';
import { Principios } from './pages/principios/principios';
import { ElementosInstitucionales } from './pages/elementos-institucionales/elementos-institucionales';
import { Infraestructura } from './pages/infraestructura/infraestructura';
import { Inicial } from './pages/niveles/inicial/inicial';
import { Primaria } from './pages/niveles/primaria/primaria';
import { Secundaria } from './pages/niveles/secundaria/secundaria';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'historia', component: Historia },
  { path: 'nuestras-metas', component: NuestrasMetas },
  { path: 'principios', component: Principios },
  { path: 'elementos-institucionales', component: ElementosInstitucionales },
  { path: 'infraestructura', component: Infraestructura },
  { path: 'niveles/inicial', component: Inicial },
  { path: 'niveles/primaria', component: Primaria },
  { path: 'niveles/secundaria', component: Secundaria },
  { path: '**', redirectTo: '' }
];
