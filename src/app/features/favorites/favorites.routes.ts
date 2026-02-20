import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const FAVORITES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/favorites-page/favorites-page.component').then(m => m.FavoritesPageComponent),
    canActivate: [authGuard]
  }
];

