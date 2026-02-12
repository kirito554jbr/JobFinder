import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {Observable} from 'rxjs';
import {AuthService} from '../../../core/services/auth.service';
import {Job} from '../../../core/models/job.model';
import {RelativeDatePipe} from '../../pipes/relative-date.pipe';
import {TruncatePipe} from '../../pipes/truncate.pipe';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-job-card',
  imports: [
    RelativeDatePipe,
    TruncatePipe,
    NgIf
  ],
  templateUrl: './job-card.component.html',
  styleUrl: './job-card.component.css'
})
export class JobCardComponent {
  @Input() job!: Job;
  @Input() isTracked: boolean = false;
  @Output() onTrackApplication = new EventEmitter<Job>();

  private authService = inject(AuthService);
  // private store = inject(Store);

  isFavorite$!: Observable<boolean>;

  ngOnInit(): void {
    // this.isFavorite$ = this.store.select(selectIsFavorite(this.job.id));
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  // toggleFavorite(event: Event): void {
  //   event.stopPropagation();
  //
  //   this.store.select(selectFavoriteByOfferId(this.job.id)).subscribe(favorite => {
  //     if (favorite?.id) {
  //       this.store.dispatch(removeFavorite({ favoriteId: favorite.id }));
  //     } else {
  //       this.store.dispatch(addFavorite({ job: this.job }));
  //     }
  //   }).unsubscribe();
  // }

  trackApplication(): void {
    if (!this.isTracked) {
      this.onTrackApplication.emit(this.job);
    }
  }
}
