import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import * as FavoritesActions from './favorites.actions';
import {FavoriteService} from '../../core/services/favorites.service';

@Injectable()
export class FavoritesEffects {
  private actions$ = inject(Actions);
  private favoriteService = inject(FavoriteService);
  private authService = inject(AuthService);

  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.loadFavorites),
      mergeMap(() =>
        this.favoriteService.getFavorites().pipe(
          map(favorites => FavoritesActions.loadFavoritesSuccess({ favorites })),
          catchError(error => of(FavoritesActions.loadFavoritesFailure({
            error: error.message || 'Erreur lors du chargement des favoris'
          })))
        )
      )
    )
  );

  addFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.addFavorite),
      mergeMap(({ job }) => {
        const user = this.authService.getCurrentUser();
        if (!user?.id) {
          return of(FavoritesActions.addFavoriteFailure({
            error: 'Utilisateur non connecté'
          }));
        }

        const favorite = {
          userId: user.id,
          offerId: job.id,
          title: job.title,
          company: job.company,
          location: job.location,
          url: job.url,
          apiSource: job.apiSource,
          dateAdded: new Date().toISOString()
        };

        return this.favoriteService.addFavorite(favorite).pipe(
          map(savedFavorite => FavoritesActions.addFavoriteSuccess({
            favorite: savedFavorite
          })),
          catchError(error => of(FavoritesActions.addFavoriteFailure({
            error: error.message || 'Erreur lors de l\'ajout aux favoris'
          })))
        );
      })
    )
  );

  removeFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.removeFavorite),
      mergeMap(({ favoriteId }) =>
        this.favoriteService.removeFavorite(favoriteId).pipe(
          map(() => FavoritesActions.removeFavoriteSuccess({ favoriteId })),
          catchError(error => of(FavoritesActions.removeFavoriteFailure({
            error: error.message || 'Erreur lors de la suppression du favori'
          })))
        )
      )
    )
  );
}

