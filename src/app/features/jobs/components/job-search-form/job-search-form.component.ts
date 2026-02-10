import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {JobSearchParams} from '../../../../core/models/job.model';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-job-search-form',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './job-search-form.component.html',
  styleUrl: './job-search-form.component.css'
})
export class JobSearchFormComponent {
  @Input() isLoading: boolean = false;
  @Output() search = new EventEmitter<Partial<JobSearchParams>>();

  private fb = new FormBuilder();

  searchForm: FormGroup  = this.fb.group({
    keywords: [''],
    location: ['']
  });

  onSearch(): void {
    const formValue = this.searchForm.value;
    this.search.emit({
      keywords: formValue.keywords || '',
      location: formValue.location || ''
    });
  }
}
