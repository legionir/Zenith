import type { Cleanup, Disposable, Readable } from '@zenith/shared';

/**
 * Represents the `RealtimeStatus` API type.
 *
 * @public
 */
export type RealtimeStatus = 'idle' | 'connecting' | 'open' | 'closing' | 'closed' | 'error';
/**
 * Represents the `RealtimeEvent` API type.
 *
 * @public
 */
export type RealtimeEvent = 'open' | 'message' | 'close' | 'error';
/** Injectable browser-compatible WebSocket. @public */
export type SocketTransport = Pick<
  WebSocket,
  | 'readyState'
  | 'bufferedAmount'
  | 'onopen'
  | 'onerror'
  | 'onmessage'
  | 'onclose'
  | 'send'
  | 'close'
>;
/** Injectable browser-compatible EventSource. @public */
export type SseTransport = Pick<
  EventSource,
  | 'readyState'
  | 'onopen'
  | 'onerror'
  | 'onmessage'
  | 'close'
  | 'addEventListener'
  | 'removeEventListener'
>;
/** A deterministic non-security scheduling source. Handles are opaque. @public */
export interface RealtimeClock {
  /** Handles the `setTimeout` operation. */
  setTimeout(callback: () => void, delay: number): unknown;
  /** Handles the `clearTimeout` operation. */
  clearTimeout(handle: unknown): void;
  /** Handles the `random` operation. */
  random(): number;
}
/**
 * Represents the `ReconnectOptions` API type.
 *
 * @public
 */
export interface ReconnectOptions {
  /**
   * The `retries` property.
   *
   * @default Infinity
   */ retries?: number;
  /**
   * The `delay` property.
   *
   * @default 1000 @unit ms
   */ delay?: number;
  /**
   * The `factor` property.
   *
   * @default 2
   */ factor?: number;
  /**
   * The `jitter` property.
   *
   * @default 0.3
   */ jitter?: number;
  /**
   * The `maxDelay` property.
   *
   * @default 30000 @unit ms
   */ maxDelay?: number;
}
/**
 * Represents the `RealtimeOptions` API type.
 *
 * @public
 */
export interface RealtimeOptions<T = unknown> {
  /** The `url` property. */
  url: string | (() => string);
  /**
   * The `transport` property.
   *
   * @default ws
   */ transport?: 'ws' | 'sse';
  /** The `protocols` property. */
  protocols?: string[];
  /** SSR never auto-connects. Explicit open() is permitted on the server. @default true */ autoConnect?: boolean;
  /**
   * The `allowInsecure` property.
   *
   * @default false
   */ allowInsecure?: boolean;
  /** The `reconnect` property. */
  reconnect?: boolean | ReconnectOptions;
  /** The `heartbeat` property. */
  heartbeat?: false | { interval: number; timeout: number; message: unknown };
  /**
   * The `parse` property.
   *
   * @default json
   */ parse?: 'json' | 'text' | ((raw: string) => T);
  /** The `serialize` property. */
  serialize?: (data: unknown) => string | ArrayBuffer;
  /** The `auth` property. */
  auth?: () => string | Promise<string>;
  /** Query auth is only used with this explicit opt-in. @default first-message */ authMode?:
    'first-message' | 'subprotocol' | 'query';
  /** The `queue` property. */
  queue?: { maxSize?: number; whileDisconnected?: 'buffer' | 'drop' };
  /**
   * The `history` property.
   *
   * @default 50
   */ history?: number;
  /**
   * The `maxMessageSize` property.
   *
   * @default 1048576 @unit bytes
   */ maxMessageSize?: number;
  /** Native WebSocket bufferedAmount ceiling. @default 1048576 @unit bytes */ maxBufferedAmount?: number;
  /** The `signal` property. */
  signal?: AbortSignal;
  /** The `withCredentials` property. */
  withCredentials?: boolean;
  /** The `webSocketFactory` property. */
  webSocketFactory?: (url: string, protocols: string[]) => SocketTransport;
  /** The `eventSourceFactory` property. */
  eventSourceFactory?: (url: string, options: EventSourceInit) => SseTransport;
  /** The `clock` property. */
  clock?: RealtimeClock;
}
/**
 * Represents the `Realtime` API type.
 *
 * @public
 */
export interface Realtime<T = unknown> extends Disposable {
  /** The `status` property. */
  readonly status: Readable<RealtimeStatus>;
  /** The `lastMessage` property. */
  readonly lastMessage: Readable<T | null>;
  /** The `messages` property. */
  readonly messages: Readable<readonly T[]>;
  /** The `error` property. */
  readonly error: Readable<unknown>;
  /** Handles the `open` operation. */
  open(): void;
  /** Handles the `close` operation. */
  close(code?: number, reason?: string): void;
  /** Handles the `send` operation. */
  send(data: unknown): void;
  /** Handles the `subscribe` operation. */
  subscribe(topic: string, callback: (data: T) => void): Cleanup;
  /** Handles the `on` operation. */
  on(event: RealtimeEvent, callback: (value: unknown) => void): Cleanup;
}
