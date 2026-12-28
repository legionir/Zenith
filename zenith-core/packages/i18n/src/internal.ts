// packages/i18n/src/internal.ts
//
// Test-only module-level reset (`@zenith/i18n/internal`, #56).
// Canonical home of __resetActiveI18n. Direct relative import: this name
// is no longer exported from the package root.
/** @internal */
export { __resetActiveI18n } from './core';
/**
 * Re-exported (GH#56) so the internal entry's signatures can name them; these
 * types are public API in `./types`. The internal aliases are tagged internal
 * and underscore-prefixed to match the entry's release level.
 * @internal
 */
export type {
  I18n as _I18n,
  I18nSignal as _I18nSignal,
  I18nReadonlySignal as _I18nReadonlySignal,
  TCallOptions as _TCallOptions,
  I18nParams as _I18nParams,
  Messages as _Messages,
  DetectContext as _DetectContext,
} from './types';
