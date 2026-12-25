/** Shared helpers for the React demos (ported from angular/demos/shared/dom.js). */

/** Escape a value for safe interpolation into an HTML string (used by table renderers). */
export function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Local (not UTC) ISO calendar date: YYYY-MM-DD. */
export function isoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function faNumber(value: number): string {
  return new Intl.NumberFormat('fa-IR').format(value);
}

export interface ApiError extends Error {
  status?: number;
}

/**
 * JSON fetch wrapper with readable Persian errors.
 * `@zenith/mock` intercepts these calls in-page; the same code works against
 * a real backend by removing the mock server bootstrap (see mock-api.ts).
 */
export async function api<T = unknown>(
  path: string,
  opts: { method?: string; body?: unknown } = {},
): Promise<T> {
  const { method = 'GET', body } = opts;
  const response = await fetch(path, {
    method,
    headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;
  if (!response.ok) {
    const error = new Error(data?.error || `خطای شبکه (${response.status})`) as ApiError;
    error.status = response.status;
    throw error;
  }
  return data as T;
}
