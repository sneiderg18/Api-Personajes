import { Routes } from '@angular/router';

// Rick & Morty
import { RickList } from './features/rick-and-morty/components/rick-list/rick-list';
import { RickDetail } from './features/rick-and-morty/components/rick-detail/rick-detail';

// Dragon Ball
import { DbList } from './features/dragon-ball/components/db-list/db-list';
import { DbDetailComponent } from './features/dragon-ball/components/db-detail/db-detail';

// Simpsons
import {  SimpsonsListComponent } from './features/simpsons/components/simpsons-list/simpsons-list';
import { SimpsonsDetailComponent } from './features/simpsons/components/simpsons-detail/simpsons-detail';

export const routes: Routes = [
  // Página principal: Rick & Morty
  { path: '', component: RickList },

  // Rick & Morty detalle
  { path: 'character/:id', component: RickDetail },

  // Dragon Ball
  { path: 'db', component: DbList },
  { path: 'db/:id', component: DbDetailComponent },

  // Simpsons
  { path: 'simpsons', component: SimpsonsListComponent },
  { path: 'simpsons/:id', component: SimpsonsDetailComponent },

  // Ruta por defecto si no existe
  { path: '**', redirectTo: '' }
];
