import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Application, ApplicationStatus } from '../models/application.model';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private apiUrl = `${environment.apiUrl}/applications`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getApplications(): Observable<Application[]> {
    const user = this.authService.getCurrentUser();
    if (!user?.id) {
      return new Observable(subscriber => subscriber.next([]));
    }
    return this.http.get<Application[]>(`${this.apiUrl}?userId=${user.id}`);
  }

  getApplicationById(id: number): Observable<Application> {
    return this.http.get<Application>(`${this.apiUrl}/${id}`);
  }

  addApplication(application: Omit<Application, 'id'>): Observable<Application> {
    return this.http.post<Application>(this.apiUrl, application);
  }

  updateApplication(id: number, updates: Partial<Application>): Observable<Application> {
    return this.http.patch<Application>(`${this.apiUrl}/${id}`, updates);
  }

  updateStatus(id: number, status: ApplicationStatus): Observable<Application> {
    return this.updateApplication(id, { status });
  }

  updateNotes(id: number, notes: string): Observable<Application> {
    return this.updateApplication(id, { notes });
  }

  deleteApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  isJobTracked(offerId: string): Observable<boolean> {
    const user = this.authService.getCurrentUser();
    if (!user?.id) {
      return new Observable(subscriber => subscriber.next(false));
    }
    return this.http.get<Application[]>(
      `${this.apiUrl}?userId=${user.id}&offerId=${offerId}`
    ).pipe(
      map(applications => applications.length > 0)
    );
  }
}
