import {createAction, props} from '@ngrx/store';
import {Job} from '../../core/models/job.model';
import {Favorite} from '../../core/models/favorite.model';

// Load favorites
export const loadFavorites =createAction('[Favorites] Load Favorites');
export const loadFavoritesSuccess = createAction(
  '[Favorites] Load Favorites Success',
  props<{ error: string }>()
);

// Add favorites
export const addFavorite = createAction(
  '[Favorites] Add Favorite',
  props<{ job: Job }>()
);

export const addFavoriteSuccess = createAction(
  '[Favorites] Add Favorite Success',
  props<{ favorite: Favorite }>()
);

export const addFavoriteFailure = createAction(
  '[Favorites] Add Favorite Failure',
  props<{ error: string }>()
);


// Remove favorite
export const removeFavorite = createAction(
  '[Favorites] Remove Favorite',
  props<{ favoriteId: number }>()
);

export const removeFavoriteSuccess = createAction(
  '[Favorites] Remove favorite Success',
  props<{ favoriteId: number }>()
);

export const removeFavoriteFailure = createAction(
  '[Favorites] Remove Favorite Failure',
  props<{ error: string }>()
);


// Clear favorites (on logout)
export const clearFavorites = createAction('[Favorites] Clear Favorites');
