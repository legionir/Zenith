import { createReservedError } from '@zenith/errors';
/**
 * Represents the `MockClock` API type.
 *
 * @public
 */
export interface MockClock {
  /** Handles the `setTimeout` operation. */
  setTimeout(callback: () => void, ms: number): ReturnType<typeof setTimeout>;
  /** Handles the `clearTimeout` operation. */
  clearTimeout(id: ReturnType<typeof setTimeout>): void;
}
/** Abortable delay, without a module-level timer or random source. @public */
export function delay(
  ms: number,
  options: { signal?: AbortSignal; clock?: MockClock } = {},
): Promise<void> {
  if (!Number.isFinite(ms) || ms < 0) return Promise.reject(new TypeError('Invalid delay.'));
  const clock = options.clock ?? {
    setTimeout: (fn: () => void, duration: number) => setTimeout(fn, duration),
    clearTimeout: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  };
  return new Promise((resolve, reject) => {
    const abort = () => {
      clock.clearTimeout(timer);
      options.signal?.removeEventListener('abort', abort);
      const error = new Error('Aborted');
      error.name = 'AbortError';
      reject(error);
    };
    const timer = clock.setTimeout(() => {
      options.signal?.removeEventListener('abort', abort);
      resolve();
    }, ms);
    options.signal?.addEventListener('abort', abort, { once: true });
    if (options.signal?.aborted) abort();
  });
}
/**
 * Represents the `MockResponseOptions` API type.
 *
 * @public
 */
export interface MockResponseOptions {
  /** The `status` property. */
  status?: number;
  /** The `headers` property. */
  headers?: HeadersInit;
  /** The `json` property. */
  json?: unknown;
  /** The `text` property. */
  text?: string;
}
/**
 * Handles the `respond` operation.
 *
 * @public
 */
export function respond(options: MockResponseOptions = {}): Response {
  if (options.json !== undefined && options.text !== undefined)
    throw new TypeError('Choose json or text, not both.');
  const headers = new Headers(options.headers);
  let body: string | undefined = options.text;
  if (options.json !== undefined) {
    body = JSON.stringify(options.json);
    if (!headers.has('Content-Type'))
      headers.set('Content-Type', 'application/json; charset=utf-8');
  }
  return new Response(body, { status: options.status ?? 200, headers });
}
/**
 * The `PASSTHROUGH` constant.
 *
 * @public
 */
export const PASSTHROUGH = Symbol.for('zenith.mock.passthrough');
/**
 * Handles the `passthrough` operation.
 *
 * @public
 */
export function passthrough(): typeof PASSTHROUGH {
  return PASSTHROUGH;
}
/**
 * Represents the `MockRequestContext` API type.
 *
 * @public
 */
export interface MockRequestContext {
  /** The `request` property. */
  request: Request;
  /** The `params` property. */
  params: Readonly<Record<string, string>>;
  /** The `url` property. */
  url: URL;
  /** The `signal` property. */
  signal: AbortSignal;
  /** Handles the `respond` operation. */
  respond(options?: MockResponseOptions): Response;
}
/**
 * Represents the `MockResolver` API type.
 *
 * @public
 */
export type MockResolver = (
  context: MockRequestContext,
) => Response | typeof PASSTHROUGH | void | Promise<Response | typeof PASSTHROUGH | void>;
/**
 * Represents the `RestHandler` API type.
 *
 * @public
 */
export interface RestHandler {
  /** The `kind` property. */
  readonly kind: 'rest';
  /** The `method` property. */
  readonly method: string;
  /** The `url` property. */
  readonly url: string | RegExp;
  /** The `resolver` property. */
  readonly resolver: MockResolver;
}
const method =
  (name: string) =>
  (url: string | RegExp, resolver: MockResolver): RestHandler => ({
    kind: 'rest',
    method: name,
    url,
    resolver,
  });
/**
 * The `rest` constant.
 *
 * @public
 */
export const rest = {
  get: method('GET'),
  post: method('POST'),
  put: method('PUT'),
  patch: method('PATCH'),
  delete: method('DELETE'),
  head: method('HEAD'),
  options: method('OPTIONS'),
  all: method('*'),
};
/**
 * Handles the `matchURL` operation.
 *
 * @internal
 */
export function matchURL(pattern: string | RegExp, url: URL): Record<string, string> | undefined {
  if (pattern instanceof RegExp) {
    const previous = pattern.lastIndex;
    try {
      pattern.lastIndex = 0;
      return pattern.test(url.href) ? {} : undefined;
    } finally {
      pattern.lastIndex = previous;
    }
  }
  let path = pattern;
  if (/^(?:https?|wss?):\/\//i.test(pattern)) {
    const absolute = new URL(pattern);
    if (absolute.origin !== url.origin) return undefined;
    path = absolute.pathname;
  }
  const keys: string[] = [];
  const escaped = path
    .split('/')
    .map((segment) => {
      if (segment.startsWith(':')) {
        keys.push(segment.slice(1));
        return '([^/]+)';
      }
      if (segment === '*') {
        keys.push('*');
        return '(.*)';
      }
      return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    })
    .join('/');
  const match = new RegExp(`^${escaped}/?$`).exec(url.pathname);
  if (!match) return undefined;
  const params: Record<string, string> = Object.create(null);
  try {
    keys.forEach((key, i) => {
      params[key] = decodeURIComponent(match[i + 1]!);
    });
  } catch {
    return undefined;
  }
  return params;
}
/** Abort an asynchronous handler without leaving its eventual rejection unobserved. @internal */
export function raceAbort<T>(work: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const abort = () => {
      signal.removeEventListener('abort', abort);
      const error = new Error('Aborted');
      error.name = 'AbortError';
      reject(error);
    };
    signal.addEventListener('abort', abort, { once: true });
    work.then(
      (value) => {
        signal.removeEventListener('abort', abort);
        if (!signal.aborted) resolve(value);
      },
      (error) => {
        signal.removeEventListener('abort', abort);
        reject(error);
      },
    );
    if (signal.aborted) abort();
  });
}
/** One response channel per resolver, including double callback/return protection. @internal */
export async function resolveRequest(
  handler: RestHandler,
  options: { request: Request; params: Record<string, string>; signal?: AbortSignal },
): Promise<Response | typeof PASSTHROUGH>;
/**
 * Handles the `resolveRequest` operation.
 *
 * @deprecated #55 — positional form; use `resolveRequest(handler, { request, params, signal })`. @internal
 */
export async function resolveRequest(
  handler: RestHandler,
  request: Request,
  params: Record<string, string>,
  signal?: AbortSignal,
): Promise<Response | typeof PASSTHROUGH>;
/** Handles the `resolveRequest` operation. */
export async function resolveRequest(
  handler: RestHandler,
  requestOrOptions:
    Request | { request: Request; params: Record<string, string>; signal?: AbortSignal },
  params?: Record<string, string>,
  signal?: AbortSignal,
): Promise<Response | typeof PASSTHROUGH> {
  const isLegacy = params !== undefined;
  const request = isLegacy
    ? (requestOrOptions as Request)
    : (requestOrOptions as { request: Request }).request;
  const resolvedParams = isLegacy
    ? params
    : (requestOrOptions as { params: Record<string, string> }).params;
  const resolvedSignal =
    signal ??
    (isLegacy ? undefined : (requestOrOptions as { signal?: AbortSignal }).signal) ??
    request.signal;
  if (resolvedSignal.aborted) throw new DOMException('Mock request was cancelled.', 'AbortError');
  let sent: Response | undefined;
  const value = await raceAbort(
    Promise.resolve(
      handler.resolver({
        request,
        url: new URL(request.url),
        params: resolvedParams,
        signal: resolvedSignal,
        respond(options) {
          if (sent) throw createReservedError('ZEN-2531');
          sent = respond(options);
          return sent;
        },
      }),
    ),
    resolvedSignal,
  );
  if (sent && value !== undefined && value !== sent) throw createReservedError('ZEN-2531');
  const response = value ?? sent;
  if (!response) throw new TypeError('Mock resolver must return a response or passthrough().');
  return response;
}
