import { registerComponents } from '@zenith/ui-elements/components';
import { ZEN_TAGS } from './tags';

export interface ReactRuntimeLike {
  createElement(
    type: string | unknown,
    props?: Record<string, unknown> | null,
    ...children: unknown[]
  ): unknown;
  forwardRef?<P = Record<string, unknown>>(
    render: (props: P, ref: unknown) => unknown
  ): unknown;
  useRef?<T>(initialValue: T): { current: T };
  useEffect?(effect: () => void | (() => void), deps?: readonly unknown[]): void;
  useImperativeHandle?<T>(
    ref: unknown,
    createHandle: () => T,
    deps?: readonly unknown[]
  ): void;
}

export type ZenEventListener = (event: Event) => void;

/**
 * Result of splitting React-facing props into the three channels a custom
 * element understands: HTML attributes, JS properties and DOM events, plus
 * the handful of props React itself must receive (`style`, `ref`, ...).
 */
export interface ZenSplitProps {
  /** Primitive props normalised to attribute strings (booleans: `true` → `"true"`, `false` omitted). */
  attributes: Record<string, string>;
  /** Objects, arrays and functions assigned directly on the element instance. */
  properties: Record<string, unknown>;
  /** Native DOM listeners keyed by event name (`onZenChange` → `zen-change`). */
  listeners: Record<string, ZenEventListener>;
  /** Props React itself must handle (`style`, `dangerouslySetInnerHTML`, ...). */
  reactProps: Record<string, unknown>;
}

const REACT_SPECIAL_PROPS = new Set([
  'style',
  'dangerouslySetInnerHTML',
  'suppressHydrationWarning',
  'suppressContentEditableWarning',
  'children',
  'key',
  'ref',
]);

/** React-style prop names whose real DOM attribute differs from a camelCase → kebab conversion. */
const ATTRIBUTE_ALIASES: Record<string, string> = {
  className: 'class',
  htmlFor: 'for',
  tabIndex: 'tabindex',
  readOnly: 'readonly',
  maxLength: 'maxlength',
  minLength: 'minlength',
  colSpan: 'colspan',
  rowSpan: 'rowspan',
  contentEditable: 'contenteditable',
  spellCheck: 'spellcheck',
  autoComplete: 'autocomplete',
  autoFocus: 'autofocus',
  autoPlay: 'autoplay',
  playsInline: 'playsinline',
  inputMode: 'inputmode',
  enterKeyHint: 'enterkeyhint',
  crossOrigin: 'crossorigin',
  srcSet: 'srcset',
  acceptCharset: 'accept-charset',
  httpEquiv: 'http-equiv',
  referrerPolicy: 'referrerpolicy',
  noValidate: 'novalidate',
  useMap: 'usemap',
  dateTime: 'datetime',
};

function toKebabCase(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

export function toAttributeName(prop: string): string {
  if (ATTRIBUTE_ALIASES[prop]) return ATTRIBUTE_ALIASES[prop];
  if (prop.includes('-') || prop === prop.toLowerCase()) return prop;
  return toKebabCase(prop);
}

function normalizeStringValue(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'bigint') return String(value);
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (value === null || value === undefined) return undefined;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function assignRef(ref: unknown, value: unknown): void {
  if (typeof ref === 'function') {
    (ref as (node: unknown) => void)(value);
  } else if (ref && typeof ref === 'object') {
    try {
      (ref as { current: unknown }).current = value;
    } catch {
      // Read-only ref objects are ignored.
    }
  }
}

let componentsRegistered = false;

function ensureComponentsRegistered(): void {
  if (componentsRegistered) return;
  if (typeof customElements === 'undefined') return;
  registerComponents();
  componentsRegistered = true;
}

/** Track which property keys were applied per element so removed props can be cleared. */
const appliedProperties = new WeakMap<Element, Set<string>>();

/**
 * Attach listeners and assign complex properties on a live custom element.
 * Returns a cleanup function that removes only the listeners it attached.
 */
export function applyElementProps(element: Element, split: ZenSplitProps): () => void {
  const listenerEntries: Array<[string, EventListener]> = [];

  for (const [eventName, handler] of Object.entries(split.listeners)) {
    const listener = handler as EventListener;
    element.addEventListener(eventName, listener);
    listenerEntries.push([eventName, listener]);
  }

  const previousKeys = appliedProperties.get(element) ?? new Set<string>();
  const nextKeys = new Set(Object.keys(split.properties));
  const target = element as unknown as Record<string, unknown>;

  for (const key of previousKeys) {
    if (!nextKeys.has(key)) {
      try {
        target[key] = undefined;
      } catch {
        // The element may expose a read-only property; ignore removal failures.
      }
    }
  }

  for (const [key, value] of Object.entries(split.properties)) {
    try {
      target[key] = value;
    } catch {
      // Custom property setters can throw while an element is still upgrading.
    }
  }
  appliedProperties.set(element, nextKeys);

  return () => {
    for (const [eventName, listener] of listenerEntries) {
      element.removeEventListener(eventName, listener);
    }
  };
}

export interface ReactAdapterSummary {
  readonly framework: 'react';
  readonly customElementPrefix: 'zen-';
  readonly componentTags: readonly string[];
  register(): void;
}

export class ZenReactAdapter {
  static readonly componentTags: readonly string[] = ZEN_TAGS;

  /**
   * Legacy prop mapping kept for framework bridges (e.g. Angular ecosystem docs).
   * `className` → `class`; `onZen*` functions → `data-listener-<event>`.
   */
  static mapProps(props: Record<string, unknown> = {}): Record<string, unknown> {
    const mapped: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(props)) {
      if (key === 'className') {
        mapped['class'] = val;
      } else if (key.startsWith('onZen') && typeof val === 'function') {
        const kebab = key
          .slice(2)
          .replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`)
          .replace(/^-/, '');
        mapped[`data-listener-${kebab}`] = val;
      } else {
        mapped[key] = val;
      }
    }
    return mapped;
  }

  /** `onZenDialogOpen` → `zen-dialog-open`, `onChange` → `change`; non-event props return null. */
  static eventNameFromProp(prop: string): string | null {
    if (!/^on[A-Z]/.test(prop)) return null;
    const kebab = prop
      .slice(2)
      .replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`)
      .replace(/^-/, '');
    return kebab || null;
  }

  static splitProps(props: Record<string, unknown> = {}): ZenSplitProps {
    const attributes: Record<string, string> = {};
    const properties: Record<string, unknown> = {};
    const listeners: Record<string, ZenEventListener> = {};
    const reactProps: Record<string, unknown> = {};

    for (const [key, rawValue] of Object.entries(props)) {
      if (rawValue === undefined || rawValue === null) continue;
      if (key === 'children' || key === 'key' || key === 'ref') continue;

      const eventName = this.eventNameFromProp(key);
      if (eventName) {
        if (typeof rawValue === 'function') {
          listeners[eventName] = rawValue as unknown as ZenEventListener;
        } else if (typeof rawValue === 'object') {
          properties[key] = rawValue;
        } else {
          const attrName = toAttributeName(key);
          const value = normalizeStringValue(rawValue);
          if (value !== undefined) attributes[attrName] = value;
        }
        continue;
      }

      if (REACT_SPECIAL_PROPS.has(key)) {
        if (key === 'style' && typeof rawValue === 'string') {
          attributes['style'] = rawValue;
        } else {
          reactProps[key] = rawValue;
        }
        continue;
      }

      const attrName = toAttributeName(key);
      const isDataOrAria = attrName.startsWith('data-') || attrName.startsWith('aria-');

      if (isDataOrAria) {
        const value = normalizeStringValue(rawValue);
        if (value !== undefined) attributes[attrName] = value;
        continue;
      }

      if (
        typeof rawValue === 'string' ||
        typeof rawValue === 'number' ||
        typeof rawValue === 'bigint'
      ) {
        attributes[attrName] = String(rawValue);
      } else if (typeof rawValue === 'boolean') {
        if (rawValue) attributes[attrName] = 'true';
      } else if (typeof rawValue === 'function') {
        // Keep functions such as `renderItem` as properties.
        if (!key.startsWith('on')) {
          properties[key] = rawValue;
        } else {
          properties[key] = rawValue;
        }
      } else {
        properties[key] = rawValue;
      }
    }

    return { attributes, properties, listeners, reactProps };
  }

  static register(): void {
    ensureComponentsRegistered();
  }

  static getInfo(): ReactAdapterSummary {
    return {
      framework: 'react',
      customElementPrefix: 'zen-',
      componentTags: ZEN_TAGS,
      register: () => ZenReactAdapter.register(),
    };
  }

  static createWrapper(
    tagName: string,
    react: ReactRuntimeLike
  ): (props?: Record<string, unknown> & { children?: unknown }) => unknown {
    ensureComponentsRegistered();

    const hooksAvailable =
      typeof react.useRef === 'function' && typeof react.useEffect === 'function';

    if (hooksAvailable) {
      const useRef = react.useRef!;
      const useEffect = react.useEffect!;
      const useImperativeHandle = react.useImperativeHandle;

      const render = (
        props: Record<string, unknown> & { children?: unknown } = {},
        forwardedRef?: unknown
      ) => {
        const { children, ...rest } = props;
        const split = this.splitProps(rest);
        const elementRef = useRef<Element | null>(null);

        useEffect(() => {
          const element = elementRef.current;
          if (!element) return undefined;
          return applyElementProps(element, split);
        });

        if (typeof useImperativeHandle === 'function') {
          useImperativeHandle(forwardedRef, () => elementRef.current, [forwardedRef]);
        }

        const elementProps: Record<string, unknown> = {
          ...split.attributes,
          ...split.reactProps,
          ref: elementRef,
        };
        return react.createElement(tagName, elementProps, children);
      };

      return (typeof react.forwardRef === 'function'
        ? react.forwardRef(render)
        : render) as (props?: Record<string, unknown> & { children?: unknown }) => unknown;
    }

    const legacyRender = (
      props: Record<string, unknown> & { children?: unknown } = {},
      forwardedRef?: unknown
    ) => {
      const { children, ...rest } = props;
      const split = this.splitProps(rest);

      let cleanup: (() => void) | null = null;
      const setRef = (node: unknown) => {
        if (cleanup) {
          cleanup();
          cleanup = null;
        }
        if (node && typeof node === 'object') {
          cleanup = applyElementProps(node as Element, split);
        }
        assignRef(forwardedRef, node ?? null);
      };

      const elementProps: Record<string, unknown> = {
        ...split.attributes,
        ...split.reactProps,
        ref: setRef,
      };
      return react.createElement(tagName, elementProps, children);
    };

    return (typeof react.forwardRef === 'function'
      ? react.forwardRef(legacyRender)
      : legacyRender) as (props?: Record<string, unknown> & { children?: unknown }) => unknown;
  }
}
