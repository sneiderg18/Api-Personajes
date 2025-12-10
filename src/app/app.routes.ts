import { Routes } from '@angular/router';

import { RickList } from './features/rick-and-morty/components/rick-list/rick-list';
import { RickDetail } from './features/rick-and-morty/components/rick-detail/rick-detail';

import { SimpsonsList } from './features/simpsons/components/simpsons-list/simpsons-list';
import { SimpsonsDetail } from './features/simpsons/components/simpsons-detail/simpsons-detail';

import { DbList } from './features/dragon-ball/components/db-list/db-list';
import { DbDetail } from './features/dragon-ball/components/db-detail/db-detail';

export const routes: Routes = [
  // Página principal
  { path: '', component: RickList },

  // Rick & Morty
  { path: 'character/:id', component: RickDetail },

  // Simpsons
  { path: 'simpsons', component: SimpsonsList },
  { path: 'simpsons/:id', component: SimpsonsDetail },

  // Dragon Ball
  { path: 'db', component: DbList },
  { path: 'db/:id', component: DbDetail },

  // Ruta por defecto
  { path: '**', redirectTo: '' }
];
