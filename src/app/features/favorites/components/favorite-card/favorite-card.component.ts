import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Favorite } from '../../../../core/models/favorite.model';
import { RelativeDatePipe } from '../../../../shared/pipes/relative-date.pipe';
@Component({
  selector: 'app-favorite-card',
  imports: [CommonModule, RelativeDatePipe],
  templateUrl: './favorite-card.component.html',
  styleUrl: './favorite-card.component.css'
})
export class FavoriteCardComponent {
  @Input() favorite!: Favorite;
  @Output() remove = new EventEmitter<number>();

  onRemove(): void {
    if (this.favorite.id) {
      this.remove.emit(this.favorite.id);

    }
  }
}
