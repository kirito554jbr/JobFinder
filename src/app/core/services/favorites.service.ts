import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Favorite } from '../models/favorite.model';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private apiUrl = `${environment.apiUrl}/favorites`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getFavorites(): Observable<Favorite[]> {
    const user = this.authService.getCurrentUser();
    if (!user?.id) {
      return new Observable(subscriber => subscriber.next([]));
    }
    return this.http.get<Favorite[]>(`${this.apiUrl}?userId=${user.id}`);
  }

  addFavorite(favorite: Omit<Favorite, 'id'>): Observable<Favorite> {
    return this.http.post<Favorite>(this.apiUrl, favorite);
  }

  removeFavorite(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  isFavorite(offerId: string): Observable<boolean> {
    const user = this.authService.getCurrentUser();
    if (!user?.id) {
      return new Observable(subscriber => subscriber.next(false));
    }
    return this.http.get<Favorite[]>(
      `${this.apiUrl}?userId=${user.id}&offerId=${offerId}`
    ).pipe(
      map(favorites => favorites.length > 0)
    );
  }

  getFavoriteByOfferId(offerId: string): Observable<Favorite | undefined> {
    const user = this.authService.getCurrentUser();
    if (!user?.id) {
      return new Observable(subscriber => subscriber.next(undefined));
    }
    return this.http.get<Favorite[]>(
      `${this.apiUrl}?userId=${user.id}&offerId=${offerId}`
    ).pipe(
      map(favorites => favorites[0])
    );
  }
}


