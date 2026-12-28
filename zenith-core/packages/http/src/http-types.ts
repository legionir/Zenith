// packages/http/src/http-types.ts
//
// تایپ‌های عمومی @zenith/http — استخراج مکانیکی از http.ts بدون تغییر
// رفتار (#40، code-first: نوشته‌شده، اجرا نشده).

// ============================================================
// Types & Interfaces
// ============================================================

/**
 * #129: رویداد پیشرفت آپلود یا دانلود HTTP.
 *
 * @public
 */
export interface HttpProgressEvent {
  /** The `loaded` property. */
  loaded: number;
  /** The `total` property. */
  total: number;
  /** The `percent` property. */
  percent: number;
}

/**
 * Represents the `ZenithHttpOptions` API type.
 *
 * @public
 */
export interface ZenithHttpOptions {
  /** Base URL prepended to relative paths */
  baseURL?: string;
  /** Request timeout in ms (0 = no timeout) */
  timeout?: number;
  /** Retry configuration */
  retry?: RetryConfig;
  /** Cache configuration */
  cache?: CacheConfig;
  /** Tags for cache invalidation */
  tags?: string[];
  /** Skip global interceptors for this request */
  skipInterceptors?: boolean;
  /** #129: قلاب گزارش پیشرفت آپلود */
  onUploadProgress?: (event: HttpProgressEvent) => void;
  /** #129: قلاب گزارش پیشرفت دانلود */
  onDownloadProgress?: (event: HttpProgressEvent) => void;
  /** #129: پیاده‌سازی سفارشی `fetch` برای تست یا محیط‌های خاص */
  fetchImpl?: typeof fetch;
}

/** The `REQUEST_CACHE_VALUES` constant. */
export const REQUEST_CACHE_VALUES = [
  'default',
  'no-store',
  'reload',
  'no-cache',
  'force-cache',
  'only-if-cached',
] as const;

/** The `REQUEST_INIT_ALLOWLIST` constant. */
export const REQUEST_INIT_ALLOWLIST: ReadonlyArray<keyof RequestInit> = Object.freeze([
  'method',
  'headers',
  'body',
  'mode',
  'credentials',
  'cache',
  'redirect',
  'referrer',
  'referrerPolicy',
  'integrity',
  'keepalive',
  'signal',
  'priority',
  'window',
]);

// #54: Zenith-specific options live under `zenith?: ZenithHttpOptions` so standard
// `RequestInit['cache']` (`RequestCache`) and `zenith.cache` (`CacheConfig`) do not collide.
// Top-level Zenith fields remain supported as deprecated aliases for backward compatibility.
/**
 * Represents the `HttpRequestOptions` API type.
 *
 * @public
 */
export interface HttpRequestOptions extends Omit<RequestInit, 'cache'> {
  /** #54: Namespace for Zenith-specific HTTP options */
  zenith?: ZenithHttpOptions;
  /**
   * Standard Fetch `RequestCache` mode (`'no-store'`, `'reload'`, ...) OR
   * legacy Zenith `CacheConfig` object (prefer `zenith: { cache: ... }`).
   */
  cache?: CacheConfig | RequestCache;
  /**
   * The `baseURL` property.
   *
   * @deprecated Prefer `zenith.baseURL` (#54)
   */
  baseURL?: string;
  /**
   * The `timeout` property.
   *
   * @deprecated Prefer `zenith.timeout` (#54)
   */
  timeout?: number;
  /**
   * The `retry` property.
   *
   * @deprecated Prefer `zenith.retry` (#54)
   */
  retry?: RetryConfig;
  /**
   * The `tags` property.
   *
   * @deprecated Prefer `zenith.tags` (#54)
   */
  tags?: string[];
  /**
   * The `skipInterceptors` property.
   *
   * @deprecated Prefer `zenith.skipInterceptors` (#54)
   */
  skipInterceptors?: boolean;
  /** #129: قلاب گزارش پیشرفت آپلود */
  onUploadProgress?: (event: HttpProgressEvent) => void;
  /** #129: قلاب گزارش پیشرفت دانلود */
  onDownloadProgress?: (event: HttpProgressEvent) => void;
  /** #129: پیاده‌سازی سفارشی `fetch` برای تست */
  fetchImpl?: typeof fetch;
}

/**
 * Represents the `RetryConfig` API type.
 *
 * @public
 */
export interface RetryConfig {
  /** Maximum number of retry attempts */
  maxAttempts?: number;
  /** Initial delay between retries in ms */
  initialDelay?: number;
  /** Multiplier for exponential backoff */
  backoffMultiplier?: number;
  /** HTTP status codes that should trigger a retry */
  retryOn?: number[];
}

/**
 * Represents the `CacheConfig` API type.
 *
 * @public
 */
export interface CacheConfig {
  /** Enable caching for this request */
  enabled?: boolean;
  /** Time-to-live in ms */
  ttl?: number;
  /** Cache key (defaults to URL + method) */
  key?: string;
}

/**
 * Represents the `HttpResponse` API type.
 *
 * @public
 */
export interface HttpResponse<T = unknown> {
  /** The `data` property. */
  data: T;
  /** The `status` property. */
  status: number;
  /** The `statusText` property. */
  statusText: string;
  /** The `headers` property. */
  headers: Headers;
  /** The `config` property. */
  config: HttpRequestOptions;
}

/**
 * Represents the `HttpError` API type.
 *
 * @public
 */
export interface HttpError extends Error {
  /** The `status` property. */
  status?: number;
  /** The `statusText` property. */
  statusText?: string;
  /** The `data` property. */
  data?: unknown;
  /** The `config` property. */
  config?: HttpRequestOptions;
}

import type { Signal } from '@zenith/state';

/**
 * Client facade returned by `http` (`@zenith/http`): the canonical
 * `(url, options?)` form plus the deprecated positional overloads (#55).
 * Declared explicitly (GH#56) so the `http` const's type does not leak
 * `typeof httpPost/httpPut/httpPatch` — those helpers stay module-local.
 * @public
 */
export interface HttpClient {
  /** Handles the `get` operation. */
  get<T = unknown>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;
  /** Handles the `post` operation. */
  post<T = unknown>(
    url: string,
    options?: HttpRequestOptions & { data?: unknown },
  ): Promise<HttpResponse<T>>;
  /**
   * Handles the `post` operation.
   *
   * @deprecated #55 — positional form; use `http.post(url, { data, ...options })`.
   */
  post<T = unknown>(
    url: string,
    data?: unknown,
    options?: HttpRequestOptions,
  ): Promise<HttpResponse<T>>;
  /** Handles the `put` operation. */
  put<T = unknown>(
    url: string,
    options?: HttpRequestOptions & { data?: unknown },
  ): Promise<HttpResponse<T>>;
  /**
   * Handles the `put` operation.
   *
   * @deprecated #55 — positional form; use `http.put(url, { data, ...options })`.
   */
  put<T = unknown>(
    url: string,
    data?: unknown,
    options?: HttpRequestOptions,
  ): Promise<HttpResponse<T>>;
  /** Handles the `patch` operation. */
  patch<T = unknown>(
    url: string,
    options?: HttpRequestOptions & { data?: unknown },
  ): Promise<HttpResponse<T>>;
  /**
   * Handles the `patch` operation.
   *
   * @deprecated #55 — positional form; use `http.patch(url, { data, ...options })`.
   */
  patch<T = unknown>(
    url: string,
    data?: unknown,
    options?: HttpRequestOptions,
  ): Promise<HttpResponse<T>>;
  /** Handles the `delete` operation. */
  delete<T = unknown>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;
  /** Create a reactive resource that auto-updates on refetch. */
  resource<T = unknown>(
    url: string,
    options?: HttpRequestOptions,
  ): {
    data: Signal<T | null>;
    loading: Signal<boolean>;
    error: Signal<HttpError | null>;
    refetch: () => Promise<void>;
  };
}

/**
 * Represents the `RequestInterceptor` API type.
 *
 * @public
 */
export type RequestInterceptor = (
  config: HttpRequestOptions,
) => HttpRequestOptions | Promise<HttpRequestOptions>;

/**
 * Represents the `ResponseInterceptor` API type.
 *
 * @public
 */
export type ResponseInterceptor = (response: HttpResponse) => HttpResponse | Promise<HttpResponse>;

/**
 * Represents the `ErrorInterceptor` API type.
 *
 * @public
 */
export type ErrorInterceptor = (error: HttpError) => void | Promise<void>;
