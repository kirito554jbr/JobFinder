import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Favorite } from '../../../../core/models/favorite.model';
import { FavoriteCardComponent } from '../favorite-card/favorite-card.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import {
  selectAllFavorites,
  selectFavoritesLoading,
  selectFavoritesError
} from '../../../../store/favorites/favorites.selectors';
import { loadFavorites, removeFavorite } from '../../../../store/favorites/favorites.actions';

@Component({
  selector: 'app-favorites-page',
  imports: [CommonModule, RouterLink, FavoriteCardComponent, LoadingSpinnerComponent],
  templateUrl: './favorites-page.component.html',
  styleUrl: './favorites-page.component.css'
})
export class FavoritesPageComponent implements OnInit {

  private store = inject(Store);

  favorites$: Observable<Favorite[]> = this.store.select(selectAllFavorites);
  loading$: Observable<boolean> = this.store.select(selectFavoritesLoading);
  error$: Observable<string | null> = this.store.select(selectFavoritesError);

  ngOnInit(): void {
    this.store.dispatch(loadFavorites());
  }

  onRemoveFavorite(favoriteId: number): void {
    this.store.dispatch(removeFavorite({ favoriteId }));
  }
}
