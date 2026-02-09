import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Job, JobSearchParams, JobSearchResult } from '../models/job.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JobService{
  private adzunaBaseUrl = environment.adzunaBaseUrl;
  private adzunaAppId = environment.adzunaAppId;
  private adzunaApiKey = environment.adzunaApiKey;

  constructor(private http: HttpClient){}

  searchJobs(params: JobSearchParams){
    const country = this.getCountryCode(params.location);

    let httpParams = new HttpParams()
      .set('app_id', this.adzunaAppId)
      .set('app_key', this.adzunaApiKey)
      .set('results_per_page', params.resultsPerPage.toString())
      .set('page', params.page.toString())
      .set('what_phrase', params.keywords)
      .set('sort_by', 'date')

  }


  private getCountryCode(location: string): string {
    const locationLower = location.toLowerCase();
    if (locationLower.includes('france') || locationLower.includes('paris')) return 'fr';
    if (locationLower.includes('germany') || locationLower.includes('berlin')) return 'de';
    if (locationLower.includes('morocco') || locationLower.includes('casablanca')) return 'gb'; // Fallback
    if (locationLower.includes('usa') || locationLower.includes('new york')) return 'us';
    return 'gb'; // Default to UK
  }
}

