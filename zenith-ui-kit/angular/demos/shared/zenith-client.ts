/**
 * Demo entry facade over the Zenith UI Kit.
 *
 * Bundled by `scripts/build-demos.mjs` into each demo's `dist/app.js`, so the
 * demo pages consume the same source components, reactivity bridge and i18n
 * utilities as the documentation portal.
 */
import { registerComponents } from '../../../shared/src/components';

export { registerComponents };
export { zenSignal, zenComputed, zenEffect, zenBatch, zenUntrack } from '../../../shared/src/core/zen-signals';
export { zenErrorBoundary, ZenErrorBoundary } from '../../../shared/src/core/zen-error-boundary';
export { ZenI18n, ZenNumberFormat, JalaliDate } from '../../../shared/src/i18n';
export { ZenDataTable } from '../../../shared/src/components/zen-data-table';
export { ToastManager } from '../../../shared/src/components/zen-toast';
export { UIManager } from '../../../shared/src/components/zen-dialog';
