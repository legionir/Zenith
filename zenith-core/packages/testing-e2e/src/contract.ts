/** Test-only browser handshake; deliberately separate from the runtime implementation. @public */
export const TEST_BRIDGE_KEY = '__ZENITH_TEST_BRIDGE__';
/**
 * The `TEST_MOUNT_KEY` constant.
 *
 * @public
 */
export const TEST_MOUNT_KEY = '__ZENITH_TEST_MOUNT__';
/**
 * Represents the `TestBridge` API type.
 *
 * @public
 */
export interface TestBridge {
  /** Handles the `ready` operation. */
  ready(): boolean;
  /** Handles the `getSignal` operation. */
  getSignal(name: string): unknown;
  /** Handles the `setSignal` operation. */
  setSignal(name: string, value: unknown): void;
  /** Handles the `snapshot` operation. */
  snapshot(): unknown;
}
/** Serializable plugin module descriptors; functions cannot cross the Playwright boundary. @public */
export interface TestPluginModule {
  /** The `module` property. */
  module: string;
  /**
   * The `exportName` property.
   *
   * @default default
   */ exportName?: string;
  /** The `options` property. */
  options?: unknown;
}
/**
 * Represents the `BrowserMountOptions` API type.
 *
 * @public
 */
export interface BrowserMountOptions {
  /** The `html` property. */
  html: string;
  /** Bound plugin module loading; unrelated to fixed boot sleeps. @default 5000 @unit ms */
  mountTimeout?: number;
  /** The `state` property. */
  state?: Record<string, unknown>;
  /** The `plugins` property. */
  plugins?: TestPluginModule[];
  /** Deterministic per-mount ID prefix. @default zen-test */ idPrefix?: string;
}
/**
 * Represents the `TestMountController` API type.
 *
 * @public
 */
export interface TestMountController {
  /** Handles the `mount` operation. */
  mount(options: BrowserMountOptions): Promise<void>;
  /** Handles the `unmount` operation. */
  unmount(): void;
}
