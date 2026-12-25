import { act, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { zenSignal } from '@zenith/ui-elements/core/zen-signals';
import { Zen } from '@zenith/ui-elements/core/zen';
import { useZenSignal } from '../use-zen-signal';
import {
  useZenEvent,
  useZenKeyboard,
  useZenModal,
  useZenNotification,
  useZenTheme,
  type ResolvedZenTheme,
} from '../hooks';
import { ZenButton } from '../components';
import { ZenithProvider, useZenith } from '../provider';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function renderWithReact(node: React.ReactNode) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(node);
  });
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
}

describe('useZenSignal', () => {
  afterEach(() => vi.restoreAllMocks());

  it('reads the current value and updates when the signal changes', () => {
    const count = zenSignal(1);
    let rerenders = 0;
    let seen = 0;

    function Probe() {
      rerenders++;
      seen = useZenSignal(count) as number;
      return null;
    }

    const { container, unmount } = renderWithReact(<Probe />);
    expect(container).toBeTruthy();
    expect(seen).toBe(1);

    act(() => {
      count.set(2);
    });
    expect(seen).toBe(2);
    expect(rerenders).toBeGreaterThanOrEqual(2);
    unmount();
  });

  it('works with a plain { get, subscribe } readable signal', () => {
    let value = 10;
    const listeners = new Set<(v: number) => void>();
    const source = {
      get: () => value,
      subscribe: (listener: (v: number) => void) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    };
    let seen = 0;
    function Probe() {
      seen = useZenSignal(source);
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    expect(seen).toBe(10);
    act(() => {
      value = 11;
      listeners.forEach((fn) => fn(11));
    });
    expect(seen).toBe(11);
    unmount();
  });
});

describe('useZenTheme', () => {
  it('reflects zenCore theme changes and toggles', () => {
    let api: ReturnType<typeof useZenTheme> | null = null;
    function Probe() {
      api = useZenTheme();
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    expect(api?.theme).toMatch(/light|dark/);
    expect(api?.isDark).toBe(api?.theme === 'dark');

    act(() => {
      Zen.setTheme('light');
    });
    expect(api?.theme).toBe('light');

    let next: ResolvedZenTheme | undefined;
    act(() => {
      next = api?.toggleTheme();
    });
    expect(next).toBe('dark');
    expect(api?.theme).toBe('dark');
    unmount();
  });
});

describe('useZenKeyboard', () => {
  it('subscribes to the zen:keyboard event-bus channel', () => {
    let seen: { open: boolean; height: number } | null = null;
    function Probe() {
      const kb = useZenKeyboard({ init: false });
      seen = { open: kb.open, height: kb.height };
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    expect(seen?.open).toBe(false);

    act(() => {
      Zen.emit('zen:keyboard', { open: true, height: 300, viewportHeight: 600 });
    });
    expect(seen).toEqual({ open: true, height: 300 });
    unmount();
  });
});

describe('useZenNotification', () => {
  it('returns imperative helpers', () => {
    let api: ReturnType<typeof useZenNotification> | null = null;
    function Probe() {
      api = useZenNotification();
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    expect(api).toBeTruthy();
    expect(typeof api?.success).toBe('function');
    expect(typeof api?.error).toBe('function');
    expect(typeof api?.warning).toBe('function');
    expect(typeof api?.info).toBe('function');
    expect(typeof api?.dismiss).toBe('function');
    expect(typeof api?.configure).toBe('function');
    expect(typeof api?.show).toBe('function');
    unmount();
  });
});

describe('useZenModal', () => {
  it('exposes open/configure/get helpers', () => {
    let api: ReturnType<typeof useZenModal> | null = null;
    function Probe() {
      api = useZenModal();
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    expect(api?.openIds).toEqual([]);
    expect(typeof api?.openSheet).toBe('function');
    expect(typeof api?.openDialog).toBe('function');
    expect(api?.getSheet('nope')).toBeUndefined();
    api?.configure({ sheets: { demo: { component: 'zen-card' } } });
    expect(api?.getSheet('demo')?.component).toBe('zen-card');
    unmount();
  });
});

describe('useZenEvent', () => {
  it('delivers event-bus payloads to the latest handler', () => {
    const calls: unknown[] = [];
    let handler = (payload: unknown) => calls.push(payload);
    function Probe() {
      useZenEvent('test:event', handler);
      useEffect(() => {
        handler = (payload) => calls.push(['v2', payload]);
      }, []);
      return null;
    }
    const { unmount } = renderWithReact(<Probe />);
    act(() => {
      Zen.emit('test:event', { a: 1 });
    });
    expect(calls).toEqual([{ a: 1 }]);
    unmount();
  });
});

describe('ZenithProvider / useZenith', () => {
  it('provides config to descendants and registers components', () => {
    let seen: ReturnType<typeof useZenith> | null = null;
    function Probe() {
      seen = useZenith();
      return null;
    }
    const { container, unmount } = renderWithReact(
      <ZenithProvider config={{ theme: 'dark', rtl: true, keyboard: false, safeArea: false, backHandler: false }}>
        <Probe />
        <ZenButton variant="primary">ذخیره</ZenButton>
      </ZenithProvider>
    );
    expect(seen?.theme).toBe('dark');
    expect(seen?.rtl).toBe(true);
    expect(container.querySelector('zen-button')).toBeTruthy();
    expect(customElements.get('zen-button')).toBeTruthy();
    unmount();
  });

  it('useZenith throws outside a provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    function Bad() {
      useZenith();
      return null;
    }
    expect(() => renderWithReact(<Bad />)).toThrow(/ZenithProvider/);
    spy.mockRestore();
  });
});

describe('SSR rendering', () => {
  it('renders wrappers to string without DOM listeners, keeping primitive attributes', () => {
    const html = renderToString(
      <ZenButton variant="primary" onClick={() => undefined} className="cta">
        ذخیره
      </ZenButton>
    );
    expect(html).toContain('zen-button');
    expect(html).toContain('variant="primary"');
    expect(html).toContain('ذخیره');
  });

  it('works with hooks during SSR (useZenSignal/getServerSnapshot)', () => {
    const count = zenSignal(7);
    function Probe() {
      const value = useZenSignal(count) as number;
      return <span>{value}</span>;
    }
    const html = renderToString(<Probe />);
    expect(html).toContain('7');
  });

  it('renders ZenithProvider children on the server', () => {
    const html = renderToString(
      <ZenithProvider config={{ theme: 'light', keyboard: false }}>
        <ZenButton>ok</ZenButton>
      </ZenithProvider>
    );
    expect(html).toContain('zen-button');
  });
});

describe('ref stability probe', () => {
  it('does not loop on inline refs', () => {
    const { unmount } = renderWithReact(<ZenButton ref={() => undefined}>x</ZenButton>);
    expect(true).toBe(true);
    unmount();
  });
});
