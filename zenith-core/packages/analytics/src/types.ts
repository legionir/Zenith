import type { Cleanup, Disposable } from '@zenith/shared';
/**
 * Represents the `AnalyticsEvent` API type.
 *
 * @public
 */
export interface AnalyticsEvent {
  /** The `type` property. */
  readonly type: 'track' | 'page' | 'identify';
  /** The `name` property. */
  readonly name: string;
  /** The `props` property. */
  readonly props?: Readonly<Record<string, unknown>>;
  /** The `timestamp` property. */
  readonly timestamp: number;
  /** The `sessionId` property. */
  readonly sessionId?: string;
}
/**
 * Represents the `AnalyticsProvider` API type.
 *
 * @public
 */
export interface AnalyticsProvider {
  /** The `name` property. */
  readonly name: string;
  /** Handles the `send` operation. */
  send(event: AnalyticsEvent): void | Promise<void>;
}
/**
 * Represents the `AnalyticsOptions` API type.
 *
 * @public
 */
export interface AnalyticsOptions {
  /** The `providers` property. */
  providers?: readonly AnalyticsProvider[];
  /** The `consent` property. */
  consent?: { required?: boolean; default?: boolean };
  /**
   * The `respectDNT` property.
   *
   * @default true
   */ respectDNT?: boolean;
  /**
   * The `autoPageViews` property.
   *
   * @default true
   */ autoPageViews?: boolean;
  /** Sampling randomness is not used for session IDs. @default 1 */ sampleRate?: number;
  /** The `batch` property. */
  batch?: { size?: number; interval?: number };
  /** The `redact` property. */
  redact?: readonly string[];
  /**
   * The `sessionTimeout` property.
   *
   * @default 1800000 @unit ms
   */ sessionTimeout?: number;
  /** Upper bound on queued events during a slow transport. @default 100 */ maxQueueSize?: number;
  /** Upper bound on unresolved provider sends. @default 100 */ maxInFlight?: number;
  /** The `now` property. */
  now?: () => number;
  /** The `random` property. */
  random?: () => number;
  /** Deterministic tests only. Defaults to a CSPRNG-backed ID. */ sessionIdFactory?: () => string;
}
/**
 * Represents the `Analytics` API type.
 *
 * @public
 */
export interface Analytics extends Disposable {
  /** Handles the `track` operation. */
  track(name: string, props?: Record<string, unknown>): void;
  /** Handles the `page` operation. */
  page(path?: string, props?: Record<string, unknown>): void;
  /** Handles the `identify` operation. */
  identify(id: string, traits?: Record<string, unknown>): void;
  /** Handles the `setConsent` operation. */
  setConsent(granted: boolean): void;
  /** Handles the `hasConsent` operation. */
  hasConsent(): boolean;
  /** Handles the `flush` operation. */
  flush(): Promise<void>;
  /** Handles the `use` operation. */
  use(provider: AnalyticsProvider): Cleanup;
}
/**
 * Represents the `AnalyticsInstance` API type.
 *
 * @deprecated Use Analytics. @public
 */
export type AnalyticsInstance = Analytics;
