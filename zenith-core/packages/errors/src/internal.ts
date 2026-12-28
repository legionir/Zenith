/** @internal Integration-only transport; not application API. */
export {
  setHostPrinter as _setHostPrinter,
  type HostSeverity as _HostSeverity,
  type HostPrinter as _HostPrinter,
} from './print';
/** @internal Error-hub introspection/reset for hosts and tests (#56). */
export {
  errorHubGeneration as _errorHubGeneration,
  isErrorRouted as _isErrorRouted,
  markErrorRouted as _markErrorRouted,
  resetErrorHubForTesting as _resetErrorHubForTesting,
} from './hub';
/** @internal Shared Levenshtein distance (see `./levenshtein`). */
export { levenshteinDistance as _levenshteinDistance } from './levenshtein';
