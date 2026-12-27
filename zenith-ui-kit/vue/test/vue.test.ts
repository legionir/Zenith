import { describe, it, expect, vi } from 'vitest';
import { effectScope } from 'vue';
import { ZenVueAdapter, type VueAppLike } from '../src/adapter';
import { useZenSignal } from '../src/use-zen-signal';
import { zenSignal } from '@zenith/ui-elements/core/zen-signals';

function makeApp(prev?: (tag: string) => boolean) {
  const provided: Array<[string | symbol, unknown]> = [];
  const app: VueAppLike = {
    config: {
      globalProperties: {},
      compilerOptions: prev ? { isCustomElement: prev } : undefined,
    },
    provide(key, value) {
      provided.push([key, value]);
    },
  };
  return { app, provided };
}

describe('ZenVueAdapter', () => {
  it('detects zen-* tags only', () => {
    expect(ZenVueAdapter.isZenTag('zen-button')).toBe(true);
    expect(ZenVueAdapter.isZenTag('zen-')).toBe(true);
    expect(ZenVueAdapter.isZenTag('div')).toBe(false);
    expect(ZenVueAdapter.isZenTag('my-zen-button')).toBe(false);
  });

  it('installs custom-element detection, registers components and provides $zenith', () => {
    const { app, provided } = makeApp();
    ZenVueAdapter.install(app);

    const isCustomElement = app.config.compilerOptions?.isCustomElement;
    expect(isCustomElement?.('zen-card')).toBe(true);
    expect(isCustomElement?.('section')).toBe(false);
    expect(customElements.get('zen-button')).toBeDefined();

    const bridge = app.config.globalProperties['$zenith'] as {
      registerComponents: () => void;
      isZenTag: (tag: string) => boolean;
    };
    expect(typeof bridge.registerComponents).toBe('function');
    expect(bridge.isZenTag('zen-modal')).toBe(true);
    expect(bridge.isZenTag('span')).toBe(false);
    expect(provided).toEqual([['zenith', bridge]]);
  });

  it('preserves an existing isCustomElement handler on the app', () => {
    const prev = vi.fn((tag: string) => tag === 'my-widget');
    const { app } = makeApp(prev);
    ZenVueAdapter.install(app);

    const isCustomElement = app.config.compilerOptions?.isCustomElement;
    expect(isCustomElement?.('my-widget')).toBe(true);
    expect(isCustomElement?.('zen-button')).toBe(true);
    expect(isCustomElement?.('div')).toBe(false);
  });

  it('binds v-model props and writes back on the default zen-change event', () => {
    let current = 'light';
    const setter = vi.fn((value: string) => {
      current = value;
    });
    const bound = ZenVueAdapter.bindZenModel(() => current, setter);

    expect(bound.value).toBe('light');
    expect(typeof (bound as Record<string, unknown>)['onZen-change']).toBe('function');
    ((bound as Record<string, unknown>)['onZen-change'] as (ev: CustomEvent<Record<string, unknown>>) => void)(
      new CustomEvent('zen-change', { detail: { value: 'dark' } }),
    );
    expect(setter).toHaveBeenCalledWith('dark');
    expect(current).toBe('dark');

    ((bound as Record<string, unknown>)['onZen-change'] as (ev: CustomEvent<Record<string, unknown>>) => void)(
      new CustomEvent('zen-change', { detail: { other: true } }),
    );
    expect(setter).toHaveBeenCalledTimes(1);
  });

  it('supports custom event names such as update:modelValue for v-model', () => {
    let current = 1;
    const setter = vi.fn((value: number) => {
      current = value;
    });
    const bound = ZenVueAdapter.bindZenModel(() => current, setter, 'update:modelValue');

    expect(bound.value).toBe(1);
    expect(typeof bound['onUpdate:modelValue']).toBe('function');
    (bound['onUpdate:modelValue'] as (ev: CustomEvent<{ value?: number }>) => void)(
      new CustomEvent('update:modelValue', { detail: { value: 5 } }),
    );
    expect(setter).toHaveBeenCalledWith(5);
  });
});

describe('useZenSignal', () => {
  it('returns a Ref that mirrors a real zenith signal synchronously', () => {
    const count = zenSignal(1);
    const value = useZenSignal(count);

    expect(value.value).toBe(1);
    count.set(4);
    expect(value.value).toBe(4);
    count.update((n) => n + 1);
    expect(count.get()).toBe(5);
  });

  it('unsubscribes when the active Vue scope is disposed', () => {
    const unsubscribe = vi.fn();
    let listener: ((value: number) => void) | undefined;
    const source = {
      get: () => 10,
      subscribe: vi.fn((fn: (value: number) => void) => {
        listener = fn;
        return unsubscribe;
      }),
    };

    let value!: { value: number };
    const scope = effectScope();
    scope.run(() => {
      value = useZenSignal(source);
    });
    expect(value.value).toBe(10);

    listener?.(20);
    expect(value.value).toBe(20);
    scope.stop();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('still subscribes outside a scope without throwing on cleanup', () => {
    const unsubscribe = vi.fn();
    let listener: ((value: string) => void) | undefined;
    const source = {
      get: () => 'a',
      subscribe: vi.fn((fn: (value: string) => void) => {
        listener = fn;
        return unsubscribe;
      }),
    };

    const value = useZenSignal(source);
    listener?.('b');
    expect(value.value).toBe('b');
    expect(unsubscribe).not.toHaveBeenCalled();
  });
});
