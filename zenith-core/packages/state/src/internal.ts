// packages/state/src/internal.ts
//
// Host/testing integration only (`@zenith/state/internal`, #56).
// Canonical home of the effect-context host hooks and the instance
// registry. Direct relative imports: the root no longer exports these
// names, so the self-specifier facade over `@zenith/state` cannot resolve
// them. Context/instance state is globalThis-keyed (see ./context.ts),
// so the root bundle and this entry share one store.
// `resetErrorHubForTesting` is owned by `@zenith/errors` and re-exported
// here for state-internal consumers, as the root used to do.
/** @internal */
export {
  setEffectContextStore as _setEffectContextStore,
  isGlobalObservationEnabled as _isGlobalObservationEnabled,
  resetStateInstanceTrackingForTesting as _resetStateInstanceTrackingForTesting,
  type EffectContext as _EffectContext,
} from './context';
/** @internal */
export { getEffectPriority as _getEffectPriority } from './effect';
/** @internal */
export { registerStateInstance as _registerStateInstance } from './error';
/** @internal */
export { _resetErrorHubForTesting } from '@zenith/errors/internal';
/** @internal */
export {
  _registerSignalInternal,
  _recordStateChangeInternal,
  _getAllSignalsInternal,
  _getSignalInfoInternal,
  _getStateTimelineInternal,
  _onStateChangeInternal,
  _nameSignalInternal,
  _clearRegistryInternal,
} from './registry';
/** @internal */
export type {
  SignalInfo as _SignalInfo,
  StateChange as _StateChange,
  InspectedSignal as _InspectedSignal,
} from './registry-types';
/** @internal */
export { Signal as _Signal } from './signal';
/**
 * Re-exported (GH#56) so the internal entry's signatures can name them; both
 * are public API (see `./context`, `./effect-subscriber`). The internal aliases
 * are tagged internal and underscore-prefixed to match the entry's release
 * level.
 * @internal
 */
export type { Owner as _Owner } from './context';
/** @internal */
export type { EffectSubscriber as _EffectSubscriber } from './effect-subscriber';
