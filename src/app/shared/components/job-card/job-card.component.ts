import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Job } from '../../../core/models/job.model';
import { RelativeDatePipe } from '../../pipes/relative-date.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { AuthService } from '../../../core/services/auth.service';
import { Store } from '@ngrx/store';
import { selectIsFavorite, selectFavoriteByOfferId } from '../../../store/favorites/favorites.selectors';
import { addFavorite, removeFavorite } from '../../../store/favorites/favorites.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-job-card',
  imports: [
    RelativeDatePipe,
    TruncatePipe,
    CommonModule
  ],
  templateUrl: './job-card.component.html',
  styleUrl: './job-card.component.css'
})
export class JobCardComponent implements OnInit{
  @Input() job!: Job;
  @Input() isTracked: boolean = false;
  @Output() onTrackApplication = new EventEmitter<Job>();

  private authService = inject(AuthService);
  private store = inject(Store);

  isFavorite$!: Observable<boolean>;

  ngOnInit(): void {
    this.isFavorite$ = this.store.select(selectIsFavorite(this.job.id));
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  toggleFavorite(event: Event): void {
    event.stopPropagation();

    this.store.select(selectFavoriteByOfferId(this.job.id)).subscribe(favorite => {
      if (favorite?.id) {
        this.store.dispatch(removeFavorite({ favoriteId: favorite.id }));
      } else {
        this.store.dispatch(addFavorite({ job: this.job }));
      }
    }).unsubscribe();
  }

  trackApplication(): void {
    if (!this.isTracked) {
      this.onTrackApplication.emit(this.job);
    }
  }
}
