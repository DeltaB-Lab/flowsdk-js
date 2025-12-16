import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import axiosRetry from 'axios-retry';
import {
  FeedFlowConfig,
  FeedFlowOptions,
  VerificationRequest,
  VerificationResponse
} from './types';
import {
  StreamsResource,
  EventsResource,
  WebhooksResource
} from './resources';
import {
  FeedFlowError,
  AuthenticationError,
  RateLimitError,
  ValidationError,
  NotFoundError,
} from './errors';

export class FeedFlowClient {
  private readonly apiKey: string;
  private readonly baseURL: string;
  private readonly axios: AxiosInstance;

  public readonly streams: StreamsResource;
  public readonly events: EventsResource;
  public readonly webhooks: WebhooksResource;

  constructor(config: FeedFlowConfig) {
    this.apiKey = config.apiKey || process.env.FEEDFLOW_API_KEY || '';
    if (!this.apiKey) {
      throw new AuthenticationError('API key is required');
    }

    this.baseURL = config.baseURL || 'https://api.feedflow.deltab.ai/api/v1/sdk';

    // Create axios instance with defaults
    this.axios = axios.create({
      baseURL: this.baseURL,
      timeout: config.timeout || 30000,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'FeedFlow-JS/1.0.0',
      },
    });

    // Configure retry logic
    axiosRetry(this.axios, {
      retries: config.maxRetries || 3,
      retryDelay: axiosRetry.exponentialDelay,
      retryCondition: (error) => {
        return axiosRetry.isNetworkOrIdempotentRequestError(error) ||
               error.response?.status === 429 ||
               (error.response?.status ?? 0) >= 500;
      },
    });

    // Add response interceptor for error handling
    this.axios.interceptors.response.use(
      (response) => response,
      this.handleError.bind(this)
    );

    // Initialize resources
    this.streams = new StreamsResource(this);
    this.events = new EventsResource(this);
    this.webhooks = new WebhooksResource(this);
  }

  /**
   * Verify a hotspot or claim
   *
   * @param content - The content to verify
   * @param sources - Optional list of source URLs
   * @returns Verification result with score and analysis
   */
  async verify(
    content: string,
    sources?: string[]
  ): Promise<VerificationResponse> {
    const data: VerificationRequest = { content };
    if (sources) {
      data.sources = sources;
    }

    const response = await this.request<VerificationResponse>('POST', '/verify', { data });
    return response;
  }

  /**
   * Make an API request
   * @internal
   */
  async request<T = any>(
    method: string,
    path: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.axios.request<T>({
      method,
      url: path,
      ...config,
    });
    return response.data;
  }

  /**
   * Handle axios errors
   * @internal
   */
  private handleError(error: AxiosError): Promise<never> {
    if (error.response) {
      const { status, data } = error.response;
      const message = (data as any)?.error || `HTTP ${status} error`;

      switch (status) {
        case 401:
          throw new AuthenticationError('Invalid API key');
        case 404:
          throw new NotFoundError(message);
        case 429:
          const retryAfter = error.response.headers['retry-after'];
          throw new RateLimitError(
            `Rate limit exceeded. Retry after ${retryAfter} seconds`
          );
        case 400:
          throw new ValidationError(message);
        default:
          if (status >= 500) {
            throw new FeedFlowError(`Server error: ${message}`);
          }
          throw new FeedFlowError(message);
      }
    } else if (error.request) {
      throw new FeedFlowError('No response from server');
    } else {
      throw new FeedFlowError(error.message);
    }
  }
}