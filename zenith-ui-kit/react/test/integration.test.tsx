import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ZenButton } from '../src/components';
import { ZenithProvider, useZenith } from '../src/provider';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const providerConfig = {
  theme: 'light' as const,
  rtl: true,
  locale: 'fa-IR',
  keyboard: false,
  safeArea: false,
  backHandler: false,
  ripple: false,
};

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
    rerender: (next: React.ReactNode) => {
      act(() => {
        root.render(next);
      });
    },
  };
}

describe('Zenith React kit integration', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a Zen wrapper inside ZenithProvider with attributes and children', () => {
    const { container, unmount } = renderWithReact(
      <ZenithProvider config={providerConfig}>
        <ZenButton variant="primary" size="lg" className="cta">
          ذخیره
        </ZenButton>
      </ZenithProvider>
    );

    const el = container.querySelector('zen-button') as HTMLElement;
    expect(el).toBeTruthy();
    expect(el.getAttribute('variant')).toBe('primary');
    expect(el.getAttribute('size')).toBe('lg');
    expect(el.getAttribute('class')).toBe('cta');
    expect(el.textContent).toContain('ذخیره');
    const inner = el.querySelector('button');
    expect(inner).toBeTruthy();
    expect(inner?.textContent).toContain('ذخیره');
    unmount();
  });

  it('exposes provider config to descendants and registers zen-* elements', () => {
    let seen: ReturnType<typeof useZenith> | null = null;
    function Probe() {
      seen = useZenith();
      return <span data-probe="ok">{seen.locale}</span>;
    }

    const { container, unmount } = renderWithReact(
      <ZenithProvider config={providerConfig}>
        <Probe />
        <ZenButton>دکمه</ZenButton>
      </ZenithProvider>
    );

    expect(seen?.theme).toBe('light');
    expect(seen?.rtl).toBe(true);
    expect(container.querySelector('[data-probe="ok"]')?.textContent).toBe('fa-IR');
    expect(customElements.get('zen-button')).toBeDefined();
    expect(container.querySelector('zen-button')).toBeTruthy();
    unmount();
  });

  it('wires events and handles a real click on the rendered button', () => {
    const onClick = vi.fn();
    const onZenChange = vi.fn();
    const { container, unmount } = renderWithReact(
      <ZenithProvider config={providerConfig}>
        <ZenButton onClick={onClick} onZenChange={onZenChange}>
          کلیک
        </ZenButton>
      </ZenithProvider>
    );

    const el = container.querySelector('zen-button') as HTMLElement;
    const inner = el.querySelector('button') as HTMLButtonElement;
    expect(inner).toBeTruthy();

    inner.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    el.dispatchEvent(new CustomEvent('zen-change', { detail: { value: 'next' } }));
    expect(onZenChange).toHaveBeenCalledTimes(1);
    expect((onZenChange.mock.calls[0][0] as CustomEvent).detail).toEqual({ value: 'next' });
    unmount();
  });

  it('updates wrapper props and children when rerendered inside the provider', () => {
    const { container, rerender, unmount } = renderWithReact(
      <ZenithProvider config={providerConfig}>
        <ZenButton variant="primary">قدیمی</ZenButton>
      </ZenithProvider>
    );
    const el = container.querySelector('zen-button') as HTMLElement;
    expect(el.getAttribute('variant')).toBe('primary');
    expect(el.textContent).toContain('قدیمی');

    rerender(
      <ZenithProvider config={providerConfig}>
        <ZenButton variant="ghost">جدید</ZenButton>
      </ZenithProvider>
    );
    expect(el.getAttribute('variant')).toBe('ghost');
    expect(el.textContent).toContain('جدید');
    unmount();
  });
});
