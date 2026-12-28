/** Document markers belong to one render lifetime and are restored in finally. @public */
export interface SSRDocument extends Document {
  /** The `__zenithSSR__` property. */
  __zenithSSR__?: boolean;
  /** The `__zenithSSRRequest__` property. */
  __zenithSSRRequest__?: object;
}
/** Minimal host DOM capability, independent of a particular optional DOM implementation. @public */
export interface SSRDOMWindow {
  /** The `document` property. */
  document: SSRDocument;
  /** The `Node` property. */
  Node?: typeof Node;
  /** The `HTMLElement` property. */
  HTMLElement?: typeof HTMLElement;
  /** The `Element` property. */
  Element?: typeof Element;
  /** The `Event` property. */
  Event?: typeof Event;
  /** The `DOMParser` property. */
  DOMParser?: typeof DOMParser;
  /** The `MouseEvent` property. */
  MouseEvent?: typeof MouseEvent;
  /** The `KeyboardEvent` property. */
  KeyboardEvent?: typeof KeyboardEvent;
  /** The `history` property. */
  history?: History;
  /** The `location` property. */
  location?: Location;
  /** Handles the `close` operation. */
  close?(): void;
}
/** Host factory owns the close callback; each render receives an exclusive instance. @public */
export interface SSRDOMInstance {
  /** The `window` property. */
  window: SSRDOMWindow;
  /** Handles the `close` operation. */
  close?(): void;
}
