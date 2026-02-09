export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary?: string;
  url: string;
  datePosted: string;
  contractType?: string;
  apiSource: string;
}

export interface JobSearchParams {
  keywords: string;
  location: string;
  page: number;
  resultsPerPage: number;
}

export interface JobSearchResult {
  jobs: Job[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
}
