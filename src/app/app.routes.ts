import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Polisport Center Bologna — Fitness, Piscina, Sport di Squadra dal 1998'
  },
  {
    path: 'attivita',
    loadComponent: () => import('./pages/attivita/attivita.component').then((m) => m.AttivitaComponent),
    title: 'Attività — Polisport Center Bologna'
  },
  {
    path: 'abbonamenti',
    loadComponent: () => import('./pages/abbonamenti/abbonamenti.component').then((m) => m.AbbonamentiComponent),
    title: 'Abbonamenti e Prezzi — Polisport Center Bologna'
  },
  {
    path: 'staff',
    loadComponent: () => import('./pages/staff/staff.component').then((m) => m.StaffComponent),
    title: 'Il Nostro Staff — Polisport Center Bologna'
  },
  {
    path: 'prenota',
    loadComponent: () => import('./pages/prenota/prenota.component').then((m) => m.PrenotaComponent),
    title: 'Prenota Tour Gratuito — Polisport Center Bologna'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
