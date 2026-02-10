import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobSearchFormComponent } from '../job-search-form/job-search-form.component';
// import { JobCardComponent } from '../../../../shared/components/job-card/job-card.component';
// import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
// import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { JobService } from '../../../../core/services/job.service';
// import { ApplicationService } from '../../../../core/services/application.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Job, JobSearchParams, JobSearchResult } from '../../../../core/models/job.model';
import { Store } from '@ngrx/store';
// import { loadFavorites } from '../../../../store/favorites/favorites.actions';

@Component({
  selector: 'app-job-list',
  imports: [],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css'
})
export class JobListComponent {

}
