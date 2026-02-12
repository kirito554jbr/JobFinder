import {inject, Injectable} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Job, JobSearchParams, JobSearchResult } from '../models/job.model';
import { environment } from '../../../environments/environment';


@Injectable({ providedIn: 'root' })
export class JobService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.adzunaBaseUrl;
  private readonly appId = environment.adzunaAppId;
  private readonly apiKey = environment.adzunaApiKey;

  searchJobs(params: JobSearchParams): Observable<JobSearchResult> {
    const country = this.getCountryCode(params.location);

    // 1. Use API-side keyword search if available
    // Adzuna uses 'what' for keywords and 'where' for location
    let httpParams = new HttpParams()
      .set('app_id', this.appId)
      .set('app_key', this.apiKey)
      .set('results_per_page', params.resultsPerPage.toString())
      .set('sort_by', 'date');

    if (params.keywords) {
      httpParams = httpParams.set('what', params.keywords);
    }

    if (this.isValidLocation(params.location)) {
      httpParams = httpParams.set('where', params.location!);
    }

    // Build URL: Adzuna path structure is baseUrl/country/search/page
    const url = `${this.baseUrl}/${country}/search/${params.page}`;

    // 2. jsonp expects the params as part of the URL string usually
    const fullUrlWithParams = `${url}?${httpParams.toString()}`;

    return this.http.jsonp<any>(fullUrlWithParams, 'callback').pipe(
      map(res => this.mapAdzunaResponse(res, params)),
      catchError(error => {
        console.error('Adzuna API Error:', error);
        return throwError(() => new Error('Search failed. Please try again.'));
      })
    );
  }

  private mapAdzunaResponse(response: any, params: JobSearchParams): JobSearchResult {
    const rawResults = response.results || [];
    const keywordLower = params.keywords?.toLowerCase().trim();

    // 3. Strict Title Filtering (since API 'what' also searches description)
    const filtered = !keywordLower
      ? rawResults
      : rawResults.filter((item: any) => item.title?.toLowerCase().includes(keywordLower));

    const jobs: Job[] = filtered.map((item: any) => ({
      id: item.id?.toString() ?? crypto.randomUUID(),
      title: item.title?.replace(/<\/?[^>]+(>|$)/g, "") || 'No title', // Adzuna sometimes returns <strong> tags
      company: item.company?.display_name || 'Company not specified',
      location: item.location?.display_name || 'Location not specified',
      description: item.description || '',
      shortDescription: this.truncate(item.description),
      salary: this.formatSalary(item),
      salaryMin: item.salary_min,
      salaryMax: item.salary_max,
      url: item.redirect_url || '',
      datePosted: item.created || new Date().toISOString(),
      contractType: item.contract_type || item.contract_time,
      apiSource: 'adzuna'
    }));

    const result: JobSearchResult = {
      jobs,
      totalResults: keywordLower ? jobs.length : (response.count || jobs.length),
      currentPage: params.page,
      totalPages: Math.ceil((response.count || jobs.length) / params.resultsPerPage)
    };

    // Console log the searched jobs
    console.log('🔍 Search params:', params);
    console.log('📋 Jobs found:', jobs.length);
    console.log('📄 Jobs:', jobs);

    return result;
  }

  private getCountryCode(location?: string): string {
    if (!location) return 'fr';
    const loc = location.toLowerCase();
    const mapping: Record<string, string> = {
      'uk': 'gb', 'london': 'gb', 'england': 'gb',
      'germany': 'de', 'berlin': 'de', 'munich': 'de',
      'usa': 'us', 'new york': 'us', 'california': 'us',
      'france': 'fr', 'paris': 'fr',
    };

    for (const key in mapping) {
      if (loc.includes(key)) return mapping[key];
    }
    return 'fr';
  }

  private formatSalary(item: any): string | undefined {
    if (!item.salary_min || !item.salary_max) return item.salary_is_predicted ? 'Salary estimated' : undefined;
    const currency = item.salary_currency || '€';
    return `${item.salary_min.toLocaleString()} - ${item.salary_max.toLocaleString()} ${currency}`;
  }

  private truncate(text: string): string {
    if (!text) return '';
    return text.length > 200 ? text.substring(0, 200) + '...' : text;
  }

  private isValidLocation(loc?: string): boolean {
    return !!loc && loc.trim() !== '' && loc.toLowerCase() !== 'all';
  }
}
