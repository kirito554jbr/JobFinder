import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, throwError } from 'rxjs';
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
      .set('sort_by', 'date');

    if (params.location && params.location.toLowerCase() !== 'all') {
      httpParams = httpParams.set('where', params.location);
    }

    const url = `${this.adzunaBaseUrl}/${country}/search/${params.page}`;

    return this.http.get<any>(url, { params: httpParams }).pipe(
      map(response => this.mapAdzunaResponse(response, params.page, params.resultsPerPage)),
      catchError(error => {
        console.error('Error fetching jobs from Adzuna:', error);
        // Return mock data for demo purposes when API fails
        return throwError(() => new Error('Failed to fetch jobs from API. Please try again later.'));
      })
    );
  }

  private mapAdzunaResponse(response: any, page: number, resultsPerPage: number): JobSearchResult {
    const jobs: Job[] = (response.results || []).map((item: any) => ({
      id: item.id?.toString() || Math.random().toString(36).substr(2, 9),
      title: item.title || 'No title',
      company: item.company?.display_name || 'Company not specified',
      location: item.location?.display_name || 'Location not specified',
      description: item.description || '',
      shortDescription: item.description ? item.description.substring(0, 200) + '...' : '',
      salary: item.salary_min && item.salary_max
        ? `${item.salary_min.toLocaleString()} - ${item.salary_max.toLocaleString()} ${item.salary_currency || 'EUR'}`
        : item.salary_is_predicted ? 'Salary estimated' : undefined,
      salaryMin: item.salary_min,
      salaryMax: item.salary_max,
      url: item.redirect_url || '',
      datePosted: item.created || new Date().toISOString(),
      contractType: item.contract_type || item.contract_time,
      apiSource: 'adzuna'
    }));

    return {
      jobs,
      totalResults: response.count || 0,
      currentPage: page,
      totalPages: Math.ceil((response.count || 0) / resultsPerPage)
    };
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

