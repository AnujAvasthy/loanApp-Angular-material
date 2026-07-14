import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'kyb',
        loadComponent: () =>
          import('./features/kyb/pages/verify-kyb/verify-kyb')
            .then(m => m.VerifyKyb)
      }
    ]
  },

  {
    path: '**',
    redirectTo: ''
  }
];