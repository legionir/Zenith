/**
 * Compatibility layer for Angular doc pages that import from `@zenith/*`.
 * Re-exports the framework-free shared core (`@zenith/ui-elements`) plus the
 * imperative directive classes that are imported directly from their files.
 */
export * from '@zenith/ui-elements';

export { ZenRipple } from '@zenith/ui-elements/directives/zen-ripple';
export { ZenAppear } from '@zenith/ui-elements/directives/zen-appear';
export { ZenBind } from '@zenith/ui-elements/directives/zen-bind';
export { ZenCountUp } from '@zenith/ui-elements/directives/zen-count-up';
export { ZenReactive } from '@zenith/ui-elements/directives/zen-reactive';
export { ZenTypewriter } from '@zenith/ui-elements/directives/zen-typewriter';
export { ZenWire } from '@zenith/ui-elements/directives/zen-wire';

import { registerComponents as __registerComponents } from '@zenith/ui-elements/components';

export const registerZenithElements = __registerComponents;
export const registerZenithComponents = __registerComponents;
export const ZenZenithComponents = __registerComponents;
