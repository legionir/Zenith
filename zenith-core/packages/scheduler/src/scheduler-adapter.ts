// packages/scheduler/src/scheduler-adapter.ts
//
// آداپتور و هوک‌های scheduler — استخراج مکانیکی از scheduler.ts،
// بدون تغییر رفتار (#40).

import { _sched } from './scheduler-state';
import { AGING_THRESHOLD, type Priority } from './scheduler-priority';

// ── SchedulerAdapter ──

/**
 * Represents the `SchedulerAdapter` API type.
 *
 * @public
 */
export interface SchedulerAdapter {
  /** Handles the `schedule` operation. */
  schedule(fn: () => void): void;
  /** Handles the `flush` operation. */
  flush(): void;
}

/** The `_customAdapter` constant. */
export const _customAdapter: { current: SchedulerAdapter | null } = _sched.customAdapter;

/**
 * Handles the `configureScheduler` operation.
 *
 * @public
 */
export function configureScheduler(adapter: SchedulerAdapter | null): void {
  _customAdapter.current = adapter;
}

// ── Debug/Trace hooks ──

/**
 * Represents the `SchedulerHooks` API type.
 *
 * @public
 */
export interface SchedulerHooks {
  /** The `onEffectScheduled` property. */
  onEffectScheduled?: (effect: () => void, priority: Priority) => void;
  /** The `onEffectExecuted` property. */
  onEffectExecuted?: {
    (effect: () => void, options: { priority: Priority; durationMs: number }): void;
    /** @deprecated #55 — positional form; use `(effect, { priority, durationMs })`. */
    (effect: () => void, priority: Priority, durationMs: number): void;
  };
  /** The `onFlushStart` property. */
  onFlushStart?: () => void;
  /** The `onFlushEnd` property. */
  onFlushEnd?: (effectsCount: number, durationMs: number) => void;
  /** The `onError` property. */
  onError?: (effect: () => void, error: unknown) => void;
}

/**
 * Handles the `setSchedulerHooks` operation.
 *
 * @public
 */
export function setSchedulerHooks(hooks: SchedulerHooks | null): void {
  _sched.hooks = hooks;
}

/**
 * Handles the `getSchedulerHooks` operation.
 *
 * @public
 */
export function getSchedulerHooks(): SchedulerHooks | null {
  return _sched.hooks;
}

// ── scheduleMicrotask ──

/**
 * Handles the `scheduleMicrotask` operation.
 *
 * @public
 */
export function scheduleMicrotask(fn: () => void): Promise<void> {
  return Promise.resolve().then(fn);
}

// Export threshold for testing and configuration
export { AGING_THRESHOLD as schedulerAgingThreshold };
