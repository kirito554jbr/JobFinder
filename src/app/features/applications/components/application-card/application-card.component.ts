import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {Application, ApplicationStatus} from '../../../../core/models/application.model';
import {RelativeDatePipe} from '../../../../shared/pipes/relative-date.pipe';
import {NgClass} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-application-card',
  imports: [
    RelativeDatePipe,
    NgClass,
    FormsModule
  ],
  templateUrl: './application-card.component.html',
  styleUrl: './application-card.component.css'
})
export class ApplicationCardComponent implements OnInit, OnChanges{
  @Input() application! : Application;
  @Output() statusChange = new EventEmitter<{ id: number; status: ApplicationStatus }>();
  @Output() notesChange = new EventEmitter <{ id: number; notes: string }>();
  @Output() delete = new EventEmitter<number>();

  notes : string = '';

  ngOnInit() {
    this.notes = this.application.notes || '';
  }

  ngOnChanges(): void  {
    this.notes = this.application.notes || '';
  }

  getStatusClass(status: ApplicationStatus): string {
    switch (status) {
      case 'en_attente': return 'bg-yellow-100 text-yellow-800';
      case 'accepte': return 'bg-green-100 text-green-800';
      case 'refuse': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getStatusLabel(status: ApplicationStatus): string {
    switch (status) {
      case 'en_attente': return 'En attente';
      case 'accepte': return 'Accepté';
      case 'refuse': return 'Refusé';
      default: return status;
    }
  }

  updateStatus(status: ApplicationStatus): void {
    if(this.application.id && status !== this.application.status){
      this.statusChange.emit({ id: this.application.id, status});
    }
  }

  saveNotes(): void {
    if (this.application.id && this.notes !== this.application.notes) {
      this.notesChange.emit({ id: this.application.id, notes: this.notes });
    }
  }

  onDelete() : void {
    if(this.application.id && confirm('Are you sure you want to delete this application ?')){
      this.delete.emit(this.application.id);
    }
  }


}
