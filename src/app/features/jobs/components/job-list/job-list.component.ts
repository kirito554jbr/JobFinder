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
import {LoadingSpinnerComponent} from '../../../../shared/components/loading-spinner/loading-spinner.component';
import {PaginationComponent} from '../../../../shared/components/pagination/pagination.component';
import {JobCardComponent} from '../../../../shared/components/job-card/job-card.component';
import {ApplicationService} from '../../../../core/services/application.service';
// import { loadFavorites } from '../../../../store/favorites/favorites.actions';

@Component({
  selector: 'app-job-list',
  imports: [
    LoadingSpinnerComponent,
    JobSearchFormComponent,
    PaginationComponent,
    JobCardComponent
  ],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css'
})
export class JobListComponent implements OnInit {
  private jobService = inject(JobService);
  private applicationService = inject(ApplicationService);
  private authService = inject(AuthService);
  // private store = inject(Store);

  jobs: Job[] = [];
  isLoading = false;
  hasSearched = false;
  currentPage = 1;
  totalPages = 1;
  totalResults = 0;
  resultsPerPage = 10;

  currentSearchParams: Partial<JobSearchParams> = {};
  trackedJobIds = new Set<string>();

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
    //   this.store.dispatch(loadFavorites());
      this.loadTrackedApplications();
    }
  }

  onSearch(params: Partial<JobSearchParams>): void {
    this.currentSearchParams = params;
    this.currentPage = 1;
    this.performSearch();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.performSearch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private performSearch(): void {
    if (!this.currentSearchParams.keywords && !this.currentSearchParams.location) {
      return;
    }

    this.isLoading = true;
    this.hasSearched = true;

    const searchParams: JobSearchParams = {
      keywords: this.currentSearchParams.keywords || '',
      location: this.currentSearchParams.location || '',
      page: this.currentPage,
      resultsPerPage: this.resultsPerPage
    };

    this.jobService.searchJobs(searchParams).subscribe({
      next: (result: JobSearchResult) => {
        this.jobs = result.jobs;
        this.totalResults = result.totalResults;
        this.totalPages = result.totalPages;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Search error:', error);
        this.isLoading = false;
        this.jobs = [];
      }
    });
  }

  private loadTrackedApplications(): void {
    this.applicationService.getApplications().subscribe({
      next: (applications) => {
        this.trackedJobIds = new Set(applications.map(app => app.offerId));
      }
    });
  }

  trackApplication(job: Job): void {
    const user = this.authService.getCurrentUser();
    if (!user?.id) return;

    const application = {
      userId: user.id,
      offerId: job.id,
      apiSource: job.apiSource,
      title: job.title,
      company: job.company,
      location: job.location,
      url: job.url,
      status: 'en_attente' as const,
      notes: '',
      dateAdded: new Date().toISOString()
    };

    this.applicationService.addApplication(application).subscribe({
      next: () => {
        this.trackedJobIds.add(job.id);
      },
      error: (error) => {
        console.error('Error tracking application:', error);
      }
    });
  }
}

