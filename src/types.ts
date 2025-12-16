export interface FeedFlowConfig {
  apiKey?: string;
  baseURL?: string;
  timeout?: number;
  maxRetries?: number;
}

export interface FeedFlowOptions {
  apiKey: string;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
}

export interface ListParams extends PaginationParams {
  category?: string;
  importance?: string;
  query?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface VerificationRequest {
  content: string;
  sources?: string[];
}

export interface VerificationResponse {
  score: number;
  confidence: number;
  status: 'verified' | 'unverified' | 'disputed';
  evidence: Evidence[];
  sources: Source[];
  analysis: string;
  timestamp: string;
}

export interface Evidence {
  type: string;
  description: string;
  weight: number;
  source?: string;
}

export interface Source {
  url: string;
  title: string;
  credibility: number;
  publishedAt: string;
}