import { registerComponents } from '@zenith/ui-elements/components';

export interface VueAppLike {
  config: {
    globalProperties: Record<string, unknown>;
    compilerOptions?: { isCustomElement?: (tag: string) => boolean };
  };
  provide(key: string | symbol, value: unknown): void;
}

export class ZenVueAdapter {
  static isZenTag(tag: string): boolean {
    return tag.startsWith('zen-');
  }

  static install(app: VueAppLike, options: { registerAll?: boolean } = {}): void {
    if (options.registerAll !== false) {
      registerComponents();
    }
    if (app.config.compilerOptions) {
      const prev = app.config.compilerOptions.isCustomElement;
      app.config.compilerOptions.isCustomElement = (tag: string) =>
        this.isZenTag(tag) || Boolean(prev?.(tag));
    } else {
      app.config.compilerOptions = {
        isCustomElement: (tag: string) => this.isZenTag(tag),
      };
    }
    const bridge = { registerComponents, isZenTag: (tag: string) => this.isZenTag(tag) };
    app.config.globalProperties['$zenith'] = bridge;
    app.provide('zenith', bridge);
  }

  static bindZenModel<T>(
    getter: () => T,
    setter: (value: T) => void,
    eventName = 'zen-change'
  ): Record<string, unknown> {
    return {
      value: getter(),
      [`on${eventName[0].toUpperCase()}${eventName.slice(1)}`]: (ev: CustomEvent<{ value?: T }>) => {
        if (ev?.detail && 'value' in ev.detail) {
          setter(ev.detail.value as T);
        }
      },
    };
  }
}
