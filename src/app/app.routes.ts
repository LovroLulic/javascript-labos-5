import { Routes } from '@angular/router';
import { Popis } from './popis/popis';
import { Prijava } from './prijava/prijava';
import { prijavljenGuard } from './prijavljen-guard';
import { Profil } from './profil/profil';
import { Registracija } from './registracija/registracija';

export const routes: Routes = [
  { path: '', component: Popis },
  { path: 'registracija', component: Registracija },
  { path: 'prijava', component: Prijava },
  { path: 'profil', component: Profil, canActivate: [prijavljenGuard] },
];
