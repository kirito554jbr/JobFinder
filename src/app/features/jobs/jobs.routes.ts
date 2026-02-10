import { Routes } from '@angular/router';

export const JOBS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/job-list/job-list.component').then(m => m.JobListComponent)
  }
];

