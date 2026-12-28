// packages/schema/src/validate-reporter.ts
//
// reporter هشدار mode:'warn' — استخراج مکانیکی از validate.ts،
// بدون تغییر رفتار (#40).

import type { Issue } from './types';

/** Handles the `isDev` operation. */
export function isDev(): boolean {
  return globalThis.__ZENITH_DEV__ !== false;
}

/**
 * Represents the `WarnReporter` API type.
 *
 * @public
 */
export type WarnReporter = (message: string, issues: readonly Issue[]) => void;

/** The `warnReporter` constant. */
export let warnReporter: WarnReporter | undefined;

/**
 * اتصال reporter هشدار برای `mode:'warn'` (مثلاً `logger.warn`).
 * با `undefined` بازمی‌گردد به حالت پیش‌فرض (بی‌اثر — سکوت prod).
 *
 * @public
 */
export function setSchemaWarnReporter(fn: WarnReporter | undefined): void {
  warnReporter = fn;
}
