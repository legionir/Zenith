import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ZEN_REACT_COMPONENTS,
  ZenButton,
  ZenDataTable,
  ZenInput,
  ZenOtpInput,
} from '../components';
import { zenTagToComponentName } from '../tags';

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
    rerender: (next: React.ReactNode) => {
      act(() => {
        root.render(next);
      });
    },
  };
}

describe('Zenith React wrappers', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('exposes a wrapper for every registered zen-* tag', () => {
    const tags = Object.keys(ZEN_REACT_COMPONENTS);
    expect(tags.length).toBe(102);
    for (const tag of tags) {
      expect(ZEN_REACT_COMPONENTS[tag as keyof typeof ZEN_REACT_COMPONENTS]).toBeTruthy();
      expect(customElements.get(tag), tag).toBeTruthy();
    }
    expect(zenTagToComponentName('zen-stat-card')).toBe('ZenStatCard');
    expect(zenTagToComponentName('zen-otp-input')).toBe('ZenOtpInput');
  });

  it('renders primitive props as attributes and children inside', () => {
    const { container, unmount } = renderWithReact(
      <ZenButton variant="primary" disabled>
        ذخیره
      </ZenButton>
    );
    const el = container.querySelector('zen-button');
    expect(el?.getAttribute('variant')).toBe('primary');
    expect(el?.hasAttribute('disabled')).toBe(true);
    expect(el?.textContent).toContain('ذخیره');
    unmount();
  });

  it('attaches zen-* events as native listeners', () => {
    const onZenComplete = vi.fn();
    const { container, unmount } = renderWithReact(<ZenOtpInput onZenComplete={onZenComplete} />);
    const el = container.querySelector('zen-otp-input') as HTMLElement;
    expect(el).toBeTruthy();
    el.dispatchEvent(new CustomEvent('zen-complete', { detail: { code: '1234' } }));
    expect(onZenComplete).toHaveBeenCalledTimes(1);
    expect((onZenComplete.mock.calls[0][0] as CustomEvent).detail).toEqual({ code: '1234' });
    unmount();
  });

  it('attaches native change/input events (form controls emit change/input)', () => {
    const onChange = vi.fn();
    const onInput = vi.fn();
    const { container, unmount } = renderWithReact(
      <ZenInput onChange={onChange} onInput={onInput} />
    );
    const el = container.querySelector('zen-input') as HTMLElement;
    el.dispatchEvent(new CustomEvent('change', { bubbles: true }));
    el.dispatchEvent(new CustomEvent('input', { bubbles: true }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onInput).toHaveBeenCalledTimes(1);
    unmount();
  });

  it('assigns complex props (columns/data) as element properties', () => {
    const columns = [{ key: 'name', label: 'نام' }];
    const data = [{ name: 'علی' }];
    const { container, unmount } = renderWithReact(
      <ZenDataTable columns={columns} data={data} />
    );
    const el = container.querySelector('zen-data-table') as unknown as {
      columns: unknown;
      data: unknown;
    };
    expect(el.columns).toBe(columns);
    expect(el.data).toBe(data);
    unmount();
  });

  it('forwards refs to the underlying custom element', () => {
    let node: HTMLElement | null = null;
    const { unmount } = renderWithReact(
      <ZenButton
        ref={(el) => {
          node = el;
        }}
      >
        سلام
      </ZenButton>
    );
    expect(node).toBeTruthy();
    expect((node as HTMLElement).tagName.toLowerCase()).toBe('zen-button');
    unmount();
  });

  it('removes listeners when the handler prop is dropped on rerender', () => {
    const onZenChange = vi.fn();
    const { container, rerender, unmount } = renderWithReact(
      <ZenInput onZenChange={onZenChange} />
    );
    const el = container.querySelector('zen-input') as HTMLElement;
    el.dispatchEvent(new CustomEvent('zen-change'));
    expect(onZenChange).toHaveBeenCalledTimes(1);

    rerender(<ZenInput />);
    el.dispatchEvent(new CustomEvent('zen-change'));
    expect(onZenChange).toHaveBeenCalledTimes(1);
    unmount();
  });

  it('updates attributes when props change', () => {
    const { container, rerender, unmount } = renderWithReact(<ZenButton variant="primary" />);
    const el = container.querySelector('zen-button') as HTMLElement;
    expect(el.getAttribute('variant')).toBe('primary');
    rerender(<ZenButton variant="ghost" />);
    expect(el.getAttribute('variant')).toBe('ghost');
    rerender(<ZenButton />);
    expect(el.getAttribute('variant')).toBeNull();
    unmount();
  });
});
