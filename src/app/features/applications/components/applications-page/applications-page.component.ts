import {Component, inject, OnInit} from '@angular/core';
import { ApplicationService } from '../../../../core/services/application.service';
import {Application, ApplicationStatus} from '../../../../core/models/application.model';
import {LoadingSpinnerComponent} from '../../../../shared/components/loading-spinner/loading-spinner.component';
import {ApplicationCardComponent} from '../application-card/application-card.component';
import {RouterLink} from '@angular/router';



@Component({
  selector: 'app-applications-page',
  imports: [
    LoadingSpinnerComponent,
    ApplicationCardComponent,
    RouterLink
  ],
  templateUrl: './applications-page.component.html',
  styleUrl: './applications-page.component.css'
})
export class ApplicationsPageComponent implements OnInit{
  private applicationService = inject(ApplicationService);

  applications : Application[] = [];
  isLoading = false;
  filterStatus : ApplicationStatus | null = null;

  ngOnInit() {
    this.loadApplications();
  }

  get filteredApplications() : Application[]{
    if(!this.filterStatus){
      return this.applications;
    }
    return this.applications.filter(app => app.status == this.filterStatus);
  }

  loadApplications() : void {
    this.isLoading = true;
    this.applicationService.getApplications().subscribe({
      next: (applications) =>{
        this.applications = applications.sort((a, b) =>
        new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
        );
        this.isLoading = false;
      },
      error: (error) =>{
        console.error('Error loading applicaitons', error);
        this.isLoading = false;
      }
    });
  }

  getCountByStatus(status: ApplicationStatus): number {
    return this.applications.filter(app => app.status === status).length;
  }

  onStatusChange(event: { id: number; status: ApplicationStatus }) : void{
    this.applicationService.updateStatus(event.id, event.status).subscribe({
      next: (updated) => {
        const index = this.applications.findIndex(app => app.id === event.id);
        if(index !== -1){
          this.applications[index] = updated;
        }
      },
      error: (error)=> {
        console.error('Error updating status', error);
      }
    });
  }

  onNotesChange(event: { id: number; notes: string }): void {
    this.applicationService.updateNotes(event.id, event.notes).subscribe({
      next: (updated) => {
        const index = this.applications.findIndex(app => app.id === event.id);
        if (index !== -1) {
          this.applications[index] = updated;
        }
      },
      error: (error) => {
        console.error('Error updating notes:', error);
      }
    });
  }

  onDelete(id: number) : void {
    this.applicationService.deleteApplication(id).subscribe({
      next: () => {
        this.applications = this.applications.filter(app => app.id !== id);
      },
      error: (error) => {
        console.error('Error deleting application', error);
      }
    });
  }
}
