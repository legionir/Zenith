// packages/devtools-core/src/core-types.ts
//
// تایپ‌های عمومی هستهٔ DevTools — استخراج مکانیکی از index.ts بدون تغییر
// رفتار (#40، code-first: نوشته‌شده، اجرا نشده).

import type { Cleanup } from '@zenith/shared';

/** Read-only heterogeneous inspection view; it is not a writable Signal\<unknown\>. @public */
export interface UntypedSignal<T = unknown> {
  /** Handles the `get` operation. */
  get(): T;
  /** Handles the `peek` operation. */
  peek?(): T;
  /** The `subscriberCount` property. */
  subscriberCount?: number;
}

/**
 * Represents the `SignalInfo` API type.
 *
 * @public
 */
export interface SignalInfo {
  /** شناسهٔ رشته‌ای یکتا (مثلاً `'sig-1'`). */
  id: string;
  /** نام اختیاری سیگنال. */
  name?: string;
  /** مقدار فعلی (یا خلاصه در حالت `captureValues: false`). */
  value: unknown;
  /** تعداد subscriberهای فعال. */
  subscriberCount: number;
  /** آیا computed است؟ */
  computed: boolean;
  /** زمان ساخت (ms). */
  createdAt: number;
  /** مرجع ضعیف به نمونهٔ Signal برای جلوگیری از نشت حافظه. */
  signalRef: WeakRef<UntypedSignal>;
}

/**
 * Represents the `StateChange` API type.
 *
 * @public
 */
export interface StateChange {
  /** شناسهٔ یکتای رخداد تغییر. */
  id: string;
  /** شناسهٔ رشته‌ای سیگنال. */
  signalId: string;
  /** نام سیگنال (در صورت وجود). */
  signalName?: string;
  /** مقدار قبلی. */
  oldValue: unknown;
  /** مقدار جدید. */
  newValue: unknown;
  /** زمان تغییر (ms). */
  timestamp: number;
}

/**
 * Represents the `SnapshotSignalEntry` API type.
 *
 * @public
 */
export interface SnapshotSignalEntry {
  /** The `name` property. */
  name?: string;
  /** The `value` property. */
  value: unknown;
}

/**
 * Represents the `Snapshot` API type.
 *
 * @public
 */
export interface Snapshot {
  /** The `version` property. */
  version: string;
  /** The `timestamp` property. */
  timestamp: number;
  /** The `signals` property. */
  signals: Record<string, SnapshotSignalEntry>;
  /** The `timelineLength` property. */
  timelineLength: number;
}

/**
 * Represents the `DevtoolsHookEventMap` API type.
 *
 * @public
 */
export interface DevtoolsHookEventMap {
  /** The `signal:create` property. */
  'signal:create': SignalInfo;
  /** The `signal:change` property. */
  'signal:change': StateChange;
  /** The `signal:dispose` property. */
  'signal:dispose': { id: string };
  /** The `signal:name` property. */
  'signal:name': { id: string; name: string };
  /** The `snapshot:restore` property. */
  'snapshot:restore': Snapshot;
  /** Additional indexed entries. */
  [event: string]: unknown;
}

/**
 * Represents the `ZenithDevtoolsCoreHook` API type.
 *
 * @public
 */
export interface ZenithDevtoolsCoreHook {
  /** The `version` property. */
  readonly version: string;
  /** Handles the `emit` operation. */
  emit<K extends keyof DevtoolsHookEventMap>(event: K, payload: DevtoolsHookEventMap[K]): void;
  /** Handles the `on` operation. */
  on<K extends keyof DevtoolsHookEventMap>(
    event: K,
    handler: (payload: DevtoolsHookEventMap[K]) => void,
  ): Cleanup;
}
