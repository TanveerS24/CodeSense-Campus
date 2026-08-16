/**
 * CodeSense Academy — API Types
 */

/** Standard API success response */
export interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: ApiMeta;
}

/** Standard API error response */
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

/** Pagination metadata */
export interface ApiMeta {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

/** Paginated list request params */
export interface PaginationParams {
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

/** Search/filter params */
export interface SearchParams extends PaginationParams {
  query?: string;
  filters?: Record<string, string | string[]>;
}

/** Health check response */
export interface HealthCheck {
  status: 'healthy' | 'degraded' | 'unhealthy';
  service: string;
  version: string;
  uptime: number;
  timestamp: string;
  checks?: Record<string, { status: string; message?: string }>;
}
