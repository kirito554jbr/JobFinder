import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  // {
  //   path: 'jobs',
  //   loadChildren: () => import('./features/jobs/jobs.routes').then(m => m.JOBS_ROUTES)
  // },
  // {
  //   path: 'favorites',
  //   loadChildren: () => import('./features/favorites/favorites.routes').then(m => m.FAVORITES_ROUTES)
  // },
  // {
  //   path: 'applications',
  //   loadChildren: () => import('./features/applications/applications.routes').then(m => m.APPLICATIONS_ROUTES)
  // },
  // {
  //   path: 'profile',
  //   loadChildren: () => import('./features/profile/profile.routes').then(m => m.PROFILE_ROUTES)
  // },
  // { path: '**', redirectTo: '' }
];
