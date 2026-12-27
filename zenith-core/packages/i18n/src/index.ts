// @zenith/i18n — Persian/RTL helpers (Phase 5) + v1.0.1 enhancements.
//
// #146 — Jalali calendar helpers live in @zenith/jalali; the legacy i18n aliases were removed in 2.0.

import { detectFromSources } from './core';
import { resolveI18nOptions as resolveI18nOptionsForDetect } from './options';
import type { I18nOptions as I18nOptionsDetect } from './types';

/** @public */
export { toPersianNums, toArabicNums, formatNumber, formatPrice, isRTL } from './jalali-compat';
/** @public */
export {
  RTL_LOCALES,
  detectTextDirection,
  getDirection,
  applyDocumentDirection,
  isolateBidi,
  resolveHorizontalStep,
  LOGICAL_CSS_MAP,
  toLogicalCss,
} from './direction';

/** @public */
export { DEFAULTS } from './defaults';
/** @public */
export {
  formatLocaleNumber,
  formatCurrency,
  formatRelativeTime,
  formatDateTime,
  formatList,
} from './formatters';
/** @public */
export type { LocaleFormatOptions, CurrencyFormatOptions } from './formatters';
// ═══════════════════════════════════════════════════════════════════════════
// #150 — Reactive I18n Engine (createI18n، ICU-subset، plugin، useI18n، detect)
// ═══════════════════════════════════════════════════════════════════════════
//
// پیاده‌سازی موتور در ماژول‌های جدا: icu.ts (قالب), core.ts (createI18n و
// plugin و detectFromSources), options.ts (schema پیش‌فرض‌ها), types.ts
// (رسوم API). این بخش فقط آن‌ها را با نام‌های عمومی spec بازصادر می‌کند.

/** @public */
export {
  createI18n,
  i18nPlugin,
  useI18n,
  bindI18nToApp,
  readSsrI18nData,
  clearSsrI18nData,
} from './core';

/** @public */
export {
  i18nOptionsSchema,
  resolveI18nOptions,
  I18N_DEFAULTS,
  languageOf,
  regionOf,
  type ResolvedI18nOptions,
} from './options';
/** @public */
export { formatTemplate, icuInvalid } from './icu';
/** @public */
export type { FormatHooks } from './icu';
/** @public */
export { createI18nDirectives, i18nStateGlobals, escapeHtmlStrict } from './directives';
/** @public */
export type {
  I18nDirectiveDefinition,
  I18nDirectiveBindContext,
  I18nDirectiveOptions,
} from './directives';
/** @public */
export type {
  I18n,
  I18nOptions,
  I18nParams,
  I18nSignal,
  I18nReadonlySignal,
  Messages,
  SsrI18nData,
  MissingStrategy,
  DetectSource,
  CalendarName,
  NumberingSystem,
  DetectContext,
  TCallOptions,
} from './types';
/** detectLocale آزاد SPEC §۳.۱: (opts, ctx?) ⇒ locale یا undefined. @public */
export function detectLocale(
  opts: I18nOptionsDetect = {},
  ctx?: import('./types').DetectContext,
): string | undefined {
  const resolved = resolveI18nOptionsForDetect(opts);
  return detectFromSources(resolved, ctx);
}
