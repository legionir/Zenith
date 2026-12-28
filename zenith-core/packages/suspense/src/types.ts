import type { Signal, ReadonlySignal } from '@zenith/state';

/**
 * Represents the `SuspenseState` API type.
 *
 * @public
 */
export interface SuspenseState {
  /** آیا در حال loading است؟ */
  loading: boolean;
  /** تعداد فرزندان در حال loading. */
  pendingCount: number;
  /** آیا timeout رخ داده؟ */
  timedOut: boolean;
  /** آیا خطا رخ داده؟ */
  error: string | null;
}

/**
 * Represents the `SuspenseContext` API type.
 *
 * @public
 */
export interface SuspenseContext {
  /** Signal وضعیت. */
  signal: Signal<SuspenseState>;
  /** ثبت شروع loading یک فرزند. */
  startLoading(id: string): void;
  /** ثبت پایان loading یک فرزند. */
  stopLoading(id: string): void;
  /** ثبت خطا. */
  reportError(err: string): void;
  /** ثبت timeout. */
  reportTimeout(): void;
  /**
   * FIX (v1.2.7): Manually reset the boundary — clears loading, timeout,
   * and error. Useful when the user clicks a "Retry" button inside the
   * timeout/error fallback.
   */
  reset(): void;
}

/**
 * Represents the `SuspenseContextOptions` API type.
 *
 * @public
 */
export interface SuspenseContextOptions {
  /** The `timeoutMs` property. */
  timeoutMs?: number;
  /** The `onSettle` property. */
  onSettle?: (settled: boolean) => void;
}

/**
 * Represents the `SuspenseOptions` API type.
 *
 * @public
 */
export interface SuspenseOptions {
  /** حداکثر زمان انتظار به میلی‌ثانیه؛ صفر یا undefined یعنی بدون timeout. */
  timeout?: number;
  /** تأخیر پیش از نمایان شدن سیگنال loading، برای جلوگیری از flicker fallback. */
  minDelay?: number;
  /** زمانی که timeout رخ می‌دهد، یک‌بار برای هر cycle بارگذاری فراخوانی می‌شود. */
  onTimeout?: () => void;
}

/**
 * Represents the `SuspenseController` API type.
 *
 * @public
 */
export interface SuspenseController {
  /** The `signal` property. */
  readonly signal: Signal<SuspenseState>;
  /** The `loading` property. */
  readonly loading: ReadonlySignal<boolean>;
  /** The `error` property. */
  readonly error: ReadonlySignal<Error | null>;
  /** Promise را تا زمان resolve/reject شدن به مرز suspense متصل می‌کند. */
  track(promise: Promise<unknown>): void;
  /** callback را پس از settled شدن همه Promiseهای ردیابی‌شده اجرا می‌کند. */
  onReady(callback: () => void): () => void;
  /** callback را برای خطای Promiseهای ردیابی‌شده ثبت می‌کند. */
  onError(callback: (error: Error) => void): () => void;
  /** timeout، error و state بارگذاری را برای retry پاک می‌کند. */
  reset(): void;
  /** listenerها و timerهای ساخته‌شده توسط کنترلر را پاکسازی می‌کند. */
  dispose(): void;
}

/**
 * Represents the `TrackPromiseOptions` API type.
 *
 * @public
 */
export interface TrackPromiseOptions {
  /** The `suspense` property. */
  suspense?: SuspenseContext | SuspenseController;
  /** The `key` property. */
  key?: string;
  /** The `timeout` property. */
  timeout?: number;
}

/**
 * Represents the `WithTimeoutOptions` API type.
 *
 * @public
 */
export interface WithTimeoutOptions {
  /** The `ms` property. */
  ms: number;
  /** The `message` property. */
  message?: string;
}

/** Loading indicator state machine. @public */
export type SuspenseLoadingPhase = 'idle' | 'pending' | 'delayed-show' | 'shown';
