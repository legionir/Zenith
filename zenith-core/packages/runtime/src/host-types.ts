/** Private browser host capabilities. */
export type TeardownFn = () => void;

/** Represents the `ZenithRootElement` API type. */
export interface ZenithRootElement extends HTMLElement {
  /** The `__zenithDelegationTeardown` property. */
  __zenithDelegationTeardown?: TeardownFn;
  /** The `__zenithDisposes` property. */
  __zenithDisposes?: (() => void)[];
}

/** globalThis حامل reload function برای HMR (فاز ۱۰). */
export interface ZenithReloadGlobal {
  /** The `__ZENITH_RELOAD__` property. */
  __ZENITH_RELOAD__?: (changedPath?: string) => void;
}

/** globalThis نگه‌دارندهٔ وضعیت DevTools (window.__ZENITH__ + پرچم dev قدیمی). */
export interface ZenithDevtoolsGlobal {
  /** The `__ZENITH__` property. */
  __ZENITH__?: { root?: unknown };
  /** The `__ZENITH_DEV__` property. */
  __ZENITH_DEV__?: boolean;
}
