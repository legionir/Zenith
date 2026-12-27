// packages/runtime/test/virtual-repeat.test.ts
// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  processVirtualRepeat,
  type VirtualProcessChildren,
} from '../src/directives/virtual-repeat';

function makeScroller(height: number): HTMLDivElement {
  const scroller = document.createElement('div');
  scroller.style.overflowY = 'auto';
  scroller.style.height = `${height}px`;
  Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: height });
  scroller.scrollTop = 0;
  document.body.appendChild(scroller);
  return scroller;
}

afterEach(() => {
  document.body.innerHTML = '';
  delete (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
  delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
  delete (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback;
  delete (globalThis as { cancelIdleCallback?: unknown }).cancelIdleCallback;
});

describe('@zenith/runtime zen-virtual', () => {
  it('ignores invalid expressions and detached elements', () => {
    const cb = vi.fn<VirtualProcessChildren>();
    const invalidEl = document.createElement('div');
    document.body.appendChild(invalidEl);
    const disposeInvalid = processVirtualRepeat(invalidEl, 'not-a-for', {}, cb);
    expect(typeof disposeInvalid).toBe('function');
    disposeInvalid();
    expect(cb).not.toHaveBeenCalled();

    const detached = document.createElement('div');
    const disposeDetached = processVirtualRepeat(
      detached,
      'item in $items',
      { $items: [1, 2] },
      cb,
    );
    disposeDetached();
    expect(cb).not.toHaveBeenCalled();
  });

  it('renders a generic virtual slice, scrolls, disposes row hooks and tears down DOM', () => {
    const scroller = makeScroller(100);
    const row = document.createElement('div');
    row.setAttribute('zen-virtual', '');
    row.setAttribute('data-item-height', '20');
    scroller.appendChild(row);

    const items = Array.from({ length: 30 }, (_, index) => ({ name: `item-${index}` }));
    let disposed = 0;
    const seen: Array<{ index: number; name: string; item: unknown }> = [];
    const cb: VirtualProcessChildren = (clone, { localContext, itemDisposes }) => {
      const item = localContext.item as { name: string };
      const index = localContext.$index as number;
      seen.push({ index, name: item.name, item: localContext.$item });
      clone.textContent = `${index}:${item.name}`;
      if (index === 0) {
        itemDisposes.push(() => {
          throw new Error('row cleanup failed');
        });
      }
      itemDisposes.push(() => {
        disposed += 1;
      });
    };

    const dispose = processVirtualRepeat(row, 'item in $items', { $items: items }, cb);
    const wrapper = scroller.querySelector('[data-zen-virtual-container="true"]') as HTMLElement;
    expect(wrapper).toBeTruthy();
    const content = wrapper.querySelector('[data-zen-virtual-content="true"]') as HTMLElement;
    const top = wrapper.querySelector('[data-zenith-virtual-spacer="top"]') as HTMLElement;
    const bottom = wrapper.querySelector('[data-zenith-virtual-spacer="bottom"]') as HTMLElement;

    // viewport 100 / itemHeight 20 = 5 visible + 2 overscan = 7 rows
    expect(content.children.length).toBe(7);
    expect(
      Array.from(content.children).map((el) => el.getAttribute('data-zenith-virtual-index')),
    ).toEqual(['0', '1', '2', '3', '4', '5', '6']);
    expect(seen[0]).toEqual({ index: 0, name: 'item-0', item: items[0] });
    expect((content.firstElementChild as HTMLElement).textContent).toBe('0:item-0');
    expect(top.style.height).toBe('0px');
    expect(bottom.style.height).toBe('460px');

    scroller.scrollTop = 100;
    scroller.dispatchEvent(new Event('scroll'));
    expect(
      Array.from(content.children).map((el) => el.getAttribute('data-zenith-virtual-index')),
    ).toEqual(['5', '6', '7', '8', '9', '10', '11']);
    expect(top.style.height).toBe('100px');
    expect(bottom.style.height).toBe('360px');
    expect(disposed).toBe(7);

    // Scroll past the end: visible slice becomes empty and spacers still update.
    scroller.scrollTop = 10_000;
    scroller.dispatchEvent(new Event('scroll'));
    expect(content.children.length).toBe(0);
    expect(top.style.height).toBe('10000px');
    expect(bottom.style.height).toBe('0px');

    // Empty currentItems short-circuits onScroll.
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll'));
    expect(content.children.length).toBe(7);

    dispose();
    expect(scroller.children.length).toBe(0);
    scroller.dispatchEvent(new Event('scroll'));
  });

  it('supports dynamic heights, invalid item heights and resize observation', () => {
    const scroller = makeScroller(100);
    const row = document.createElement('div');
    row.setAttribute('data-item-height', 'not-a-number');
    row.setAttribute('zen-dynamic-heights', '');
    scroller.appendChild(row);

    let observerCallback: ResizeObserverCallback | null = null;
    const observe = vi.fn();
    const unobserve = vi.fn();
    const disconnect = vi.fn();
    class FakeResizeObserver {
      constructor(cb: ResizeObserverCallback) {
        observerCallback = cb;
      }
      observe = observe;
      unobserve = unobserve;
      disconnect = disconnect;
    }
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;

    const items = Array.from({ length: 20 }, (_, index) => index);
    const cb = vi.fn<VirtualProcessChildren>();
    const dispose = processVirtualRepeat(row, 'item in $items', { $items: items }, cb);
    expect(row.hasAttribute('zen-dynamic-heights')).toBe(false);
    expect(observerCallback).toBeTruthy();
    expect(observe).toHaveBeenCalledTimes(6); // fallback itemHeight 32 -> ceil(100/32)+2

    const content = scroller.querySelector('[data-zen-virtual-content="true"]') as HTMLElement;
    const rendered = Array.from(content.children) as HTMLElement[];
    const missingIndex = document.createElement('div');
    const badIndex = document.createElement('div');
    badIndex.setAttribute('data-zenith-virtual-index', 'abc');
    observerCallback!(
      [
        { target: missingIndex, contentRect: { height: 99 } },
        { target: badIndex, contentRect: { height: 99 } },
        { target: rendered[0]!, contentRect: { height: 50 } },
        { target: rendered[1]!, contentRect: { height: 10 } },
      ] as unknown as ResizeObserverEntry[],
      {} as ResizeObserver,
    );

    const top = scroller.querySelector('[data-zenith-virtual-spacer="top"]') as HTMLElement;
    const bottom = scroller.querySelector('[data-zenith-virtual-spacer="bottom"]') as HTMLElement;
    scroller.scrollTop = 55;
    scroller.dispatchEvent(new Event('scroll'));
    // Accumulated heights: row0=50; row1=10 => scrollTop 55 lands on index 1.
    expect(top.style.height).toBe('50px');
    expect(bottom.style.height).toBe(`${(20 - 1 - (Math.ceil(100 / 32) + 2)) * 32}px`);
    expect(unobserve).toHaveBeenCalled();

    // Toggle dynamic branch while heights array is empty (new list length).
    dispose();
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('renders table mode with spacer rows and scroll updates, reporting child errors', () => {
    const table = document.createElement('table');
    const tbody = document.createElement('tbody');
    table.appendChild(tbody);
    const tr = document.createElement('tr');
    tr.innerHTML = '<td>A</td><td>B</td>';
    tr.setAttribute('zen-virtual', '');
    tr.setAttribute('data-item-height', '25');
    tbody.appendChild(tr);
    const sibling = document.createElement('tr');
    sibling.innerHTML = '<td>sibling</td>';
    tbody.appendChild(sibling);
    document.body.appendChild(table);

    Object.defineProperty(document.body, 'clientHeight', { configurable: true, value: 100 });
    Object.defineProperty(document.body, 'scrollTop', {
      configurable: true,
      writable: true,
      value: 0,
    });

    const items = Array.from({ length: 10 }, (_, index) => ({ id: index }));
    let calls = 0;
    const cb: VirtualProcessChildren = (clone, { localContext }) => {
      calls += 1;
      if (localContext.$index === 1) throw new Error('child failure');
      clone.setAttribute('data-row-id', String((localContext.row as { id: number }).id));
    };
    const dispose = processVirtualRepeat(tr, 'row in $items', { $items: items }, cb);
    const top = tbody.querySelector('[data-zenith-virtual-spacer="top"]') as HTMLElement;
    const bottom = tbody.querySelector('[data-zenith-virtual-spacer="bottom"]') as HTMLElement;
    expect(top.nextElementSibling?.tagName).toBe('TR');
    expect(bottom.nextElementSibling).toBe(sibling);
    expect(tr.parentElement).toBeNull();
    expect(calls).toBe(6);
    expect(tbody.querySelectorAll('tr[data-zenith-virtual-index]').length).toBe(6);
    expect(top.querySelector('td')!.colSpan).toBe(2);
    expect(bottom.querySelector('td')!.colSpan).toBe(2);
    expect(top.style.height).toBe('0px');
    expect(bottom.style.height).toBe('100px');

    document.body.scrollTop = 50;
    document.body.dispatchEvent(new Event('scroll'));
    expect(endIndices(tbody)).toEqual(['2', '3', '4', '5', '6', '7']);
    expect(top.style.height).toBe('50px');
    expect(bottom.style.height).toBe('50px');

    dispose();
    expect(tbody.querySelector('[data-zenith-virtual-spacer="top"]')).toBeNull();
    expect(tbody.querySelector('[data-zenith-virtual-spacer="bottom"]')).toBeNull();
    expect(sibling.parentElement).toBe(tbody);
    delete (document.body as unknown as Record<string, unknown>).clientHeight;
    delete (document.body as unknown as Record<string, unknown>).scrollTop;
  });

  it('handles throwing and non-array list expressions as empty lists', () => {
    const scroller = makeScroller(80);
    const rowA = document.createElement('div');
    scroller.appendChild(rowA);
    const context: Record<string, unknown> = {};
    Object.defineProperty(context, '$items', {
      get() {
        throw new Error('list failed');
      },
    });
    const cb = vi.fn<VirtualProcessChildren>();
    const disposeA = processVirtualRepeat(rowA, 'item in $items', context, cb);
    expect(cb).not.toHaveBeenCalled();
    expect(scroller.querySelector('[data-zen-virtual-content="true"]')!.children.length).toBe(0);
    disposeA();

    const rowB = document.createElement('div');
    scroller.appendChild(rowB);
    const disposeB = processVirtualRepeat(rowB, 'item in $items', { $items: 'not-an-array' }, cb);
    expect(cb).not.toHaveBeenCalled();
    disposeB();
  });
});

function endIndices(tbody: HTMLElement): Array<string | null> {
  return Array.from(tbody.querySelectorAll('[data-zenith-virtual-index]')).map((el) =>
    el.getAttribute('data-zenith-virtual-index'),
  );
}
