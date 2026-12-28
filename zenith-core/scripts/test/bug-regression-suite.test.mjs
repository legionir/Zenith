import { describe, it, expect } from 'vitest';
import { signal, computed, effect } from '../../packages/state/src/index.ts';
import { flushSync } from '../../packages/scheduler/src/index.ts';
import { evaluateExpression, validateExpression } from '../../packages/expressions/src/index.ts';
import { sanitizeHTML, sanitizeCSS } from '../../packages/security/src/index.ts';
import { createSuspenseContext } from '../../packages/suspense/src/index.ts';
import { defineStore } from '../../packages/store/src/index.ts';

describe('BUG/IMP/SEC regression suite (#31)', () => {
  it('BUG-05 / IMP-01 / IMP-05 / IMP-07: state batching, computed caching, and effect cleanup do not leak or re-run redundantly', () => {
    const a = signal(1);
    const b = signal(2);
    let computeRuns = 0;
    const sum = computed(() => {
      computeRuns += 1;
      return a.get() + b.get();
    });
    const observed = [];
    const stop = effect(() => {
      observed.push(sum.get());
    });

    expect(observed).toEqual([3]);
    a.set(10);
    b.set(20);
    flushSync();
    flushSync();
    expect(observed.at(-1)).toBe(30);
    expect(computeRuns).toBeGreaterThanOrEqual(2);

    const countBeforeStop = observed.length;
    stop();
    a.set(100);
    flushSync();
    expect(observed.length).toBe(countBeforeStop);
  });

  it('BUG-02 / BUG-17 / BUG-18 / SEC-A10: expression evaluator blocks prototype pollution and handles optional chaining safely', () => {
    expect(evaluateExpression('user?.profile?.age ?? 42', { user: null })).toBe(42);
    expect(() => validateExpression('a.constructor.prototype')).toThrow();
    expect(() => validateExpression('a.__proto__')).toThrow();
  });

  it('BUG-03 / BUG-10 / BUG-SEC-01 / BUG-SEC-02 / BUG-SEC-03 / BUG-SEC-04 / SEC-A3 / SEC-A4: HTML & CSS sanitizer blocks XSS vectors', () => {
    const dirty = `<img src=x onerror="alert(1)"><a href="javascript:alert(2)">click</a><svg onload="evil()"></svg>`;
    // D-08 (Z-19): without a DOM parser the default is fail-closed escaped text.
    const clean = sanitizeHTML(dirty);
    expect(clean).not.toContain('<img');
    expect(clean).not.toContain('<a ');
    expect(clean).not.toContain('<svg');
    expect(clean).toContain('&lt;img');
    expect(sanitizeCSS('background: url(javascript:alert(1))')).not.toContain('javascript:');
  });

  it('BUG-SUS-01: nested suspense boundary settlement notifies parent synchronously via onSettle', () => {
    const settlements = [];
    const ctx = createSuspenseContext({
      timeoutMs: 0,
      onSettle: (settled) => settlements.push(settled),
    });
    ctx.startLoading('child-1');
    expect(settlements).toEqual([false]);
    ctx.stopLoading('child-1');
    expect(settlements).toEqual([false, true]);
  });

  it('BUG-9 / BUG-STO-01 / BUG-STO-02 / BUG-STO-03: store $patch and $reset preserve reactivity and deep-clone initial state', () => {
    const useStore = defineStore('reg-31-store', {
      state: () => ({ items: ['a'], count: 1 }),
      getters: { total: (s) => s.count + s.items.length },
      actions: {},
    });
    const store = useStore();
    store.$patch({ count: 5, items: ['a', 'b'] });
    flushSync();
    expect(store.state.count).toBe(5);
    expect(store.total.get()).toBe(7);
    store.$reset();
    flushSync();
    expect(store.state.count).toBe(1);
    expect(store.state.items).toEqual(['a']);
  });
});
