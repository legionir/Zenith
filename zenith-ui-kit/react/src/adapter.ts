import { registerComponents } from '@zenith/ui-elements/components';

export interface ReactRuntimeLike {
  createElement(
    type: string | unknown,
    props?: Record<string, unknown> | null,
    ...children: unknown[]
  ): unknown;
  forwardRef?<P = Record<string, unknown>>(
    render: (props: P, ref: unknown) => unknown
  ): unknown;
}

export class ZenReactAdapter {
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

  static createWrapper(
    tagName: string,
    react: ReactRuntimeLike
  ): (props?: Record<string, unknown> & { children?: unknown }) => unknown {
    registerComponents();
    const render = (props: Record<string, unknown> & { children?: unknown } = {}, ref?: unknown) => {
      const { children, ...rest } = props;
      const mapped = this.mapProps(rest);
      if (ref !== undefined) mapped['ref'] = ref;
      return react.createElement(tagName, mapped, children);
    };
    return (typeof react.forwardRef === 'function'
      ? react.forwardRef(render)
      : render) as (props?: Record<string, unknown> & { children?: unknown }) => unknown;
  }
}
