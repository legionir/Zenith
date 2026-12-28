// packages/ssr/src/internal.ts
//
// Host/adapter integration only (`@zenith/ssr/internal`, #56).
// Canonical home of the AsyncLocalStorage/DOM-globals surface.
// Direct relative imports: the root no longer exports these names.
// Single live copy: the root's render modules import `domAls` from this
// entry (via the `@zenith/ssr/internal` self-specifier), so the ALS
// instance adapters read is the one the renderer writes.
/** @internal */
export {
  domAls as _domAls,
  getDOMGlobals as _getDOMGlobals,
  installDOMGlobalGetters as _installDOMGlobalGetters,
  isAsyncLocalStorageAvailable as _isAsyncLocalStorageAvailable,
  createAsyncContextStore as _createAsyncContextStore,
  getSSRRuntimeEnv as _getSSRRuntimeEnv,
  type AsyncContextStore as _AsyncContextStore,
  type DOMGlobals as _DOMGlobals,
} from './dom-context';
/**
 * Re-exported (GH#56) so the internal entry's signatures can name them; both
 * are public API (see `./dom-types`, `./server-component-types`). The internal
 * aliases are tagged internal and underscore-prefixed to match the entry's
 * release level.
 * @internal
 */
export type { SSRDOMWindow as _SSRDOMWindow, SSRDocument as _SSRDocument } from './dom-types';
/** @internal */
export type { ServerComponent as _ServerComponent } from './server-component-types';
