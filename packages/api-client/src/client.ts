/**
 * CodeSense Academy — Base API Client
 *
 * Typed HTTP client wrapper that:
 * - Auto-attaches Authorization header from Supabase session
 * - Generates and propagates X-Correlation-ID
 * - Normalizes error responses
 * - Supports request/response interceptors
 */
import type { ApiResponse, ApiError } from '@codesense/types';

export interface RequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export interface ApiClientConfig {
  baseUrl: string;
  getAccessToken?: () => Promise<string | null>;
}

function generateCorrelationId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
}

export class ApiClient {
  private baseUrl: string;
  private getAccessToken: () => Promise<string | null>;

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.getAccessToken = config.getAccessToken ?? (() => Promise.resolve(null));
  }

  async request<T>(config: RequestConfig): Promise<T> {
    const url = new URL(`${this.baseUrl}${config.path}`);

    // Append query params
    if (config.params) {
      Object.entries(config.params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      });
    }

    // Build headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Correlation-ID': generateCorrelationId(),
      ...config.headers,
    };

    // Attach auth token
    const token = await this.getAccessToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url.toString(), {
      method: config.method,
      headers,
      body: config.body ? JSON.stringify(config.body) : undefined,
      signal: config.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      const error = data as ApiError;
      throw new ApiClientError(
        error.error?.message ?? 'Request failed',
        response.status,
        error.error?.code ?? 'UNKNOWN_ERROR',
        error.error?.details,
      );
    }

    return (data as ApiResponse<T>).data;
  }

  get<T>(path: string, params?: Record<string, string | number | boolean | undefined>, signal?: AbortSignal) {
    return this.request<T>({ method: 'GET', path, params, signal });
  }

  post<T>(path: string, body?: unknown) {
    return this.request<T>({ method: 'POST', path, body });
  }

  put<T>(path: string, body?: unknown) {
    return this.request<T>({ method: 'PUT', path, body });
  }

  patch<T>(path: string, body?: unknown) {
    return this.request<T>({ method: 'PATCH', path, body });
  }

  delete<T>(path: string) {
    return this.request<T>({ method: 'DELETE', path });
  }
}

export class ApiClientError extends Error {
  public status: number;
  public code: string;
  public details?: Record<string, unknown>;

  constructor(
    message: string,
    status: number,
    code: string,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
