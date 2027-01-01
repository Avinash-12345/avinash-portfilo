import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Avinash Gara | Front-End Developer', children: [] },
  { path: 'projects', redirectTo: '' },
  { path: 'experience', redirectTo: '' },
  { path: '**', redirectTo: '' }
];
