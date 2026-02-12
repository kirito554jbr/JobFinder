import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const APPLICATIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/applications-page/applications-page.component').then(m => m.ApplicationsPageComponent),
    canActivate: [authGuard]
  }
];
