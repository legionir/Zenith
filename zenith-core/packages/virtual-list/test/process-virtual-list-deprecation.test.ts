// @vitest-environment jsdom
// Z-21 — processVirtualList removed; canonical createVirtualList behavior remains.
import { describe, it, expect } from 'vitest';
import { signal } from '@zenith/state';
import { flushSync } from '@zenith/scheduler';
import * as api from '../src';
import { createVirtualList } from '../src/controller';

interface Row {
  id: number;
  name: string;
}

function makeContainer(): HTMLElement {
  document.body.innerHTML = '<div id="c" style="height:100px;overflow:auto"></div>';
  const c = document.getElementById('c')!;
  Object.defineProperty(c, 'clientHeight', { value: 100, configurable: true });
  return c;
}

function makeRows(n: number): Row[] {
  return Array.from({ length: n }, (_, i) => ({ id: i, name: `row-${i}` }));
}

describe('createVirtualList replaces removed directive wrapper', () => {
  it('keeps processVirtualList out of the public entry', () => {
    expect('processVirtualList' in api).toBe(false);
  });

  it('renders visible rows through the shared engine', () => {
    const items = signal(makeRows(50));
    const el = makeContainer();
    const list = createVirtualList({
      items,
      itemSize: 40,
      container: el,
      renderItem: (item) => {
        const row = document.createElement('div');
        row.className = 'row';
        row.textContent = item.name;
        return row;
      },
    });
    const rows = el.querySelectorAll('.row');
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(50);
    expect(rows[0]!.textContent).toBe('row-0');
    expect(list.getState().totalSize).toBe(50 * 40);
    list.dispose();
  });

  it('reacts to list replacement and supports controller surface', () => {
    const items = signal(makeRows(30));
    const el = makeContainer();
    const list = createVirtualList({
      items,
      itemSize: 40,
      container: el,
      renderItem: (item) => {
        const row = document.createElement('div');
        row.className = 'row';
        row.textContent = item.name;
        return row;
      },
    });
    const before = el.querySelectorAll('.row').length;
    items.set([]);
    flushSync();
    expect(el.querySelectorAll('.row').length).toBe(0);
    expect(before).toBeGreaterThan(0);
    list.scrollToIndex(10);
    list.invalidateMeasurements();
    list.dispose();
  });
});
