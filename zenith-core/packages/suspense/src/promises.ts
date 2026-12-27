import { trackPromiseOptions, withTimeoutOptions } from './options';
import { secureId } from '@zenith/security';
import type { TrackPromiseOptions, WithTimeoutOptions, SuspenseContext } from './types';

/**
 * Track a promise inside a Suspense boundary (#55: options-object signature).
 */
/** @public */
export function trackPromise<T>(promise: Promise<T>, options?: TrackPromiseOptions): Promise<T> {
  const opts = trackPromiseOptions.resolve(options);
  const trackKey = opts.key ?? `zen-promise-${secureId(4)}`;
  const tracked =
    opts.timeout && opts.timeout > 0 ? withTimeout(promise, { ms: opts.timeout }) : promise;

  if (!opts.suspense) return tracked;

  if ('track' in opts.suspense) {
    opts.suspense.track(tracked);
    return tracked;
  }

  const targetCtx: SuspenseContext = opts.suspense;
  targetCtx.startLoading(trackKey);
  return tracked.then(
    (value) => {
      targetCtx.stopLoading(trackKey);
      return value;
    },
    (err) => {
      targetCtx.reportError(err instanceof Error ? err.message : String(err));
      throw err;
    },
  );
}

/**
 * Wrap a promise with a timeout (#55: options-object signature).
 */
/** @public */
export function withTimeout<T>(promise: Promise<T>, options: WithTimeoutOptions): Promise<T> {
  const resolved = withTimeoutOptions.resolve(options);
  const ms = resolved.ms;
  const message = resolved.message ?? `Operation timed out after ${ms}ms`;

  if (ms <= 0) return promise;

  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(message));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}
