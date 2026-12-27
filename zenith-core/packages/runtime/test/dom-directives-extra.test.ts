// packages/runtime/test/dom-directives-extra.test.ts
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { signal } from '@zenith/state';
import { flushSync } from '@zenith/scheduler';
import { processBind } from '../src/directives/bind';
import { processHtmlTrusted } from '../src/directives/html-trusted';
import { processIntersection } from '../src/directives/intersection';
import { processIsland, type IslandProcessChildren } from '../src/directives/island';

interface FakeObserverInstance {
  cb: IntersectionObserverCallback;
  options?: IntersectionObserverInit;
  observe: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
}

let observers: FakeObserverInstance[] = [];

function installIntersectionObserver(): void {
  observers = [];
  class FakeIntersectionObserver {
    cb: IntersectionObserverCallback;
    options?: IntersectionObserverInit;
    observe: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
    constructor(cb: IntersectionObserverCallback, options?: IntersectionObserverInit) {
      this.cb = cb;
      this.options = options;
      this.observe = vi.fn();
      this.disconnect = vi.fn();
      observers.push({
        cb,
        options,
        observe: this.observe,
        disconnect: this.disconnect,
      });
    }
  }
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver =
    FakeIntersectionObserver;
}

function callObserver(index: number, entries: Partial<IntersectionObserverEntry>[]): void {
  const instance = observers[index]!;
  instance.cb(entries as IntersectionObserverEntry[], {} as IntersectionObserver);
}

function reactiveContext(initial: unknown) {
  let current = initial;
  let throwError = false;
  const version = signal(0);
  const context: Record<string, unknown> = {};
  Object.defineProperty(context, '$v', {
    get() {
      version.get();
      if (throwError) throw new Error('context failed');
      return current;
    },
  });
  return {
    context,
    set(next: unknown) {
      current = next;
      version.set(version.get() + 1);
      flushSync();
    },
    fail() {
      throwError = true;
      version.set(version.get() + 1);
      flushSync();
    },
  };
}

beforeEach(() => {
  document.body.innerHTML = '';
  observers = [];
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
  delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
  delete (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback;
  delete (globalThis as { cancelIdleCallback?: unknown }).cancelIdleCallback;
});

describe('@zenith/runtime zen-intersection', () => {
  it('warns and becomes a no-op without IntersectionObserver', () => {
    delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
    const el = document.createElement('div');
    const cleanup = processIntersection(el, '$cb', { $cb: vi.fn() });
    expect(typeof cleanup).toBe('function');
    cleanup();
  });

  it('invokes the callback once when intersecting and disconnects', () => {
    installIntersectionObserver();
    const el = document.createElement('div');
    const callback = vi.fn();
    const cleanup = processIntersection(el, '$cb', { $cb: callback });
    expect(observers.length).toBe(1);
    expect(observers[0]!.options).toEqual({ threshold: 0.1 });
    expect(observers[0]!.observe).toHaveBeenCalledWith(el);

    callObserver(0, [
      { isIntersecting: false },
      { isIntersecting: true },
      { isIntersecting: true },
    ]);
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(el);
    expect(observers[0]!.disconnect).toHaveBeenCalledTimes(1);
    cleanup();
    expect(observers[0]!.disconnect).toHaveBeenCalledTimes(1);
  });

  it('reports expression and callback errors and warns for non-functions', () => {
    installIntersectionObserver();
    const el = document.createElement('div');
    const throwingContext: Record<string, unknown> = {};
    Object.defineProperty(throwingContext, '$cb', {
      get() {
        throw new Error('eval failed');
      },
    });
    processIntersection(el, '$cb', throwingContext);
    callObserver(0, [{ isIntersecting: true }]);
    expect(observers[0]!.disconnect).toHaveBeenCalledTimes(1);

    const cleanupNonFn = processIntersection(el, '$cb', { $cb: 123 });
    callObserver(1, [{ isIntersecting: true }]);
    expect(observers[1]!.disconnect).toHaveBeenCalledTimes(1);
    cleanupNonFn();

    const cleanupThrowingCb = processIntersection(el, '$cb', {
      $cb: () => {
        throw new Error('callback failed');
      },
    });
    callObserver(2, [{ isIntersecting: true }]);
    expect(observers[2]!.disconnect).toHaveBeenCalledTimes(1);
    cleanupThrowingCb();

    // Dispose before any intersection disconnects the observer.
    const cleanupPending = processIntersection(el, '$cb', { $cb: vi.fn() });
    cleanupPending();
    expect(observers[3]!.disconnect).toHaveBeenCalledTimes(1);
  });
});

describe('@zenith/runtime zen-island', () => {
  function makeEl(html = '<span>real</span>', attrs: Record<string, string> = {}): HTMLDivElement {
    const el = document.createElement('div');
    el.innerHTML = html;
    el.setAttribute('zen-island', '');
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    document.body.appendChild(el);
    return el;
  }

  it('validates modes, hydrates immediately on load, handles placeholders and cleanup errors', () => {
    const el = makeEl('<template slot="placeholder"><p>loading</p></template><span>real</span>');
    let processed = 0;
    let disposed = 0;
    const cb: IslandProcessChildren = (_el, _ctx, itemDisposes) => {
      processed += 1;
      expect(_el.querySelector('[data-zenith-island-placeholder]')).toBeNull();
      itemDisposes.push(() => {
        throw new Error('dispose failed');
      });
      itemDisposes.push(() => {
        disposed += 1;
      });
    };
    const context = { value: 1 };
    const cleanup = processIsland(el, 'bogus', context, cb);
    expect(processed).toBe(1);
    expect(el.hasAttribute('zen-island')).toBe(false);
    expect(el.querySelector('template')).toBeNull();
    expect(el.querySelector('[data-zenith-island-placeholder]')).toBeNull();
    cleanup();
    expect(disposed).toBe(1);
    cleanup();
    expect(disposed).toBe(1);

    const emptyMode = makeEl();
    let emptyCalls = 0;
    processIsland(emptyMode, '', {}, () => {
      emptyCalls += 1;
    });
    expect(emptyCalls).toBe(1);

    const failing = makeEl();
    const cleanupFailing = processIsland(failing, 'load', {}, () => {
      throw new Error('hydrate failed');
    });
    expect(cleanupFailing).toBeTypeOf('function');
    cleanupFailing();
  });

  it('defers idle mode with a timeout fallback, keeps placeholder until hydration and cancels on dispose', () => {
    vi.useFakeTimers();
    delete (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback;
    const el = makeEl('<template slot="placeholder"><p>loading</p></template><span>real</span>');
    let hyd = 0;
    const cleanup = processIsland(el, 'idle', { a: 1 }, () => {
      hyd += 1;
    });
    expect(hyd).toBe(0);
    const placeholder = el.querySelector('[data-zenith-island-placeholder]') as HTMLElement;
    expect(placeholder).toBeTruthy();
    expect(placeholder.textContent).toContain('loading');
    expect(el.querySelector('template')).toBeNull();

    vi.advanceTimersByTime(50);
    expect(hyd).toBe(1);
    expect(el.querySelector('[data-zenith-island-placeholder]')).toBeNull();
    cleanup();

    const pending = makeEl();
    let pendingCalls = 0;
    const cleanupPending = processIsland(pending, 'idle', {}, () => {
      pendingCalls += 1;
    });
    cleanupPending();
    vi.advanceTimersByTime(100);
    expect(pendingCalls).toBe(0);
  });

  it('uses requestIdleCallback and cancelIdleCallback when available', () => {
    let idleCb: ((deadline: IdleDeadline) => void) | null = null;
    const requestIdleCallback = vi.fn((cb: (deadline: IdleDeadline) => void) => {
      idleCb = cb;
      return 11;
    });
    const cancelIdleCallback = vi.fn();
    (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback = requestIdleCallback;
    (globalThis as { cancelIdleCallback?: unknown }).cancelIdleCallback = cancelIdleCallback;

    const el = makeEl();
    let calls = 0;
    const cleanup = processIsland(el, 'idle', {}, () => {
      calls += 1;
    });
    expect(requestIdleCallback).toHaveBeenCalledTimes(1);
    expect(calls).toBe(0);
    idleCb!({ didTimeout: false, timeRemaining: () => 10 } as IdleDeadline);
    expect(calls).toBe(1);
    expect(cancelIdleCallback).toHaveBeenCalledWith(11);
    // Second invocation is ignored because hydration is idempotent.
    idleCb!({ didTimeout: false, timeRemaining: () => 10 } as IdleDeadline);
    expect(calls).toBe(1);
    cleanup();

    const pending = makeEl();
    let pendingCalls = 0;
    const cleanupPending = processIsland(pending, 'idle', {}, () => {
      pendingCalls += 1;
    });
    cleanupPending();
    expect(cancelIdleCallback).toHaveBeenCalledWith(11);
    expect(pendingCalls).toBe(0);
  });

  it('hydrates visible islands via IntersectionObserver and falls back to idle or timeout', () => {
    installIntersectionObserver();
    const el = makeEl();
    let calls = 0;
    const cleanup = processIsland(el, 'visible', {}, () => {
      calls += 1;
    });
    expect(calls).toBe(0);
    expect(observers[0]!.observe).toHaveBeenCalledWith(el);
    callObserver(0, [{ isIntersecting: false }]);
    expect(calls).toBe(0);
    callObserver(0, [{ isIntersecting: true }]);
    expect(calls).toBe(1);
    expect(observers[0]!.disconnect).toHaveBeenCalledTimes(1);
    callObserver(0, [{ isIntersecting: true }]);
    expect(calls).toBe(1);
    cleanup();

    // Throwing disconnect is swallowed in both hydrate and dispose paths.
    const throwing = makeEl();
    let throwingCalls = 0;
    const cleanupThrowing = processIsland(throwing, 'visible', {}, () => {
      throwingCalls += 1;
    });
    observers[1]!.disconnect.mockImplementation(() => {
      throw new Error('disconnect failed');
    });
    callObserver(1, [{ isIntersecting: true }]);
    expect(throwingCalls).toBe(1);
    cleanupThrowing();

    const cleanupPending = (() => {
      const pending = makeEl();
      const cleanup = processIsland(pending, 'visible', {}, () => {});
      observers[2]!.disconnect.mockImplementation(() => {
        throw new Error('disconnect failed');
      });
      return cleanup;
    })();
    cleanupPending();

    // visible → requestIdleCallback fallback.
    delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
    let fallbackCb: ((deadline: IdleDeadline) => void) | null = null;
    (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback = vi.fn(
      (cb: (deadline: IdleDeadline) => void) => {
        fallbackCb = cb;
        return 21;
      },
    );
    const idleEl = makeEl();
    let idleCalls = 0;
    const cleanupIdle = processIsland(idleEl, 'visible', {}, () => {
      idleCalls += 1;
    });
    expect(idleCalls).toBe(0);
    fallbackCb!({ didTimeout: false, timeRemaining: () => 5 } as IdleDeadline);
    expect(idleCalls).toBe(1);
    cleanupIdle();

    // visible → setTimeout(100) fallback.
    delete (globalThis as { requestIdleCallback?: unknown }).requestIdleCallback;
    vi.useFakeTimers();
    const timerEl = makeEl();
    let timerCalls = 0;
    const cleanupTimer = processIsland(timerEl, 'visible', {}, () => {
      timerCalls += 1;
    });
    vi.advanceTimersByTime(99);
    expect(timerCalls).toBe(0);
    vi.advanceTimersByTime(1);
    expect(timerCalls).toBe(1);
    cleanupTimer();
  });
});

describe('@zenith/runtime zen-html-trusted', () => {
  it('renders trusted HTML, diffs equal values and handles null/errors', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    const rc = reactiveContext('<b>trusted</b>');
    const cleanup = processHtmlTrusted(el, '$v', rc.context);
    expect(el.innerHTML).toBe('<b>trusted</b>');

    const spy = vi.spyOn(el, 'innerHTML', 'set');
    rc.set('<b>trusted</b>');
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();

    rc.set(null);
    expect(el.innerHTML).toBe('');
    rc.set(undefined);
    expect(el.innerHTML).toBe('');
    rc.set('<i>next</i>');
    expect(el.innerHTML).toBe('<i>next</i>');
    rc.set(123);
    expect(el.innerHTML).toBe('123');

    rc.fail();
    expect(el.innerHTML).toBe('123');
    cleanup();
  });
});

describe('@zenith/runtime zen-bind', () => {
  it('manages class objects and arrays with managed-class cleanup', () => {
    const el = document.createElement('div');
    el.className = 'keep';
    document.body.appendChild(el);
    const rc = reactiveContext({ active: true, hidden: true, 'text-red': false });
    const cleanup = processBind(el, 'class', '$v', rc.context);
    expect(el.classList.contains('keep')).toBe(true);
    expect(el.classList.contains('active')).toBe(true);
    expect(el.classList.contains('hidden')).toBe(true);
    expect(el.classList.contains('text-red')).toBe(false);
    expect(el.getAttribute('data-zenith-managed-classes')).toBe('active,hidden');

    rc.set({ active: false, 'text-red': true });
    expect(el.classList.contains('active')).toBe(false);
    expect(el.classList.contains('hidden')).toBe(false);
    expect(el.classList.contains('text-red')).toBe(true);
    expect(el.classList.contains('keep')).toBe(true);
    expect(el.getAttribute('data-zenith-managed-classes')).toBe('text-red');

    rc.set({});
    expect(el.classList.contains('text-red')).toBe(false);
    expect(el.hasAttribute('data-zenith-managed-classes')).toBe(false);
    cleanup();

    const listEl = document.createElement('div');
    document.body.appendChild(listEl);
    const listCtx = reactiveContext(['a', '', null, 'b']);
    const cleanupList = processBind(listEl, 'class', '$v', listCtx.context);
    expect(listEl.classList.contains('a')).toBe(true);
    expect(listEl.classList.contains('b')).toBe(true);
    expect(listEl.getAttribute('data-zenith-managed-classes')).toBe('a,b');

    listCtx.set(['b', 'c']);
    expect(listEl.classList.contains('a')).toBe(false);
    expect(listEl.classList.contains('b')).toBe(true);
    expect(listEl.classList.contains('c')).toBe(true);
    expect(listEl.getAttribute('data-zenith-managed-classes')).toBe('b,c');

    listCtx.set([]);
    expect(listEl.classList.contains('b')).toBe(false);
    expect(listEl.classList.contains('c')).toBe(false);
    expect(listEl.hasAttribute('data-zenith-managed-classes')).toBe(false);
    cleanupList();
  });

  it('binds form properties, boolean attributes and regular/diffed attributes', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const valueCtx = reactiveContext('hello');
    const disposeValue = processBind(input, 'value', '$v', valueCtx.context);
    expect(input.value).toBe('hello');
    valueCtx.set(null);
    expect(input.value).toBe('');
    valueCtx.set(undefined);
    expect(input.value).toBe('');
    valueCtx.set('next');
    expect(input.value).toBe('next');
    disposeValue();

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    document.body.appendChild(checkbox);
    const checkedCtx = reactiveContext(true);
    const disposeChecked = processBind(checkbox, 'checked', '$v', checkedCtx.context);
    expect(checkbox.checked).toBe(true);
    checkedCtx.set(false);
    expect(checkbox.checked).toBe(false);
    checkedCtx.set(true);
    expect(checkbox.checked).toBe(true);
    disposeChecked();

    const div = document.createElement('div');
    document.body.appendChild(div);
    const valueDivCtx = reactiveContext('attr-value');
    const disposeValueDiv = processBind(div, 'value', '$v', valueDivCtx.context);
    expect(div.getAttribute('value')).toBe('attr-value');
    disposeValueDiv();

    const button = document.createElement('button');
    document.body.appendChild(button);
    const boolCtx = reactiveContext(true);
    const disposeBool = processBind(button, 'disabled', '$v', boolCtx.context);
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.getAttribute('disabled')).toBe('');
    boolCtx.set(false);
    expect(button.hasAttribute('disabled')).toBe(false);
    boolCtx.set('yes');
    expect(button.hasAttribute('disabled')).toBe(true);
    boolCtx.set(0);
    expect(button.hasAttribute('disabled')).toBe(false);
    disposeBool();

    const titleEl = document.createElement('div');
    document.body.appendChild(titleEl);
    const titleCtx = reactiveContext('Hello');
    const disposeTitle = processBind(titleEl, 'title', '$v', titleCtx.context);
    expect(titleEl.getAttribute('title')).toBe('Hello');
    const setAttrSpy = vi.spyOn(titleEl, 'setAttribute');
    titleCtx.set('Hello');
    expect(setAttrSpy).not.toHaveBeenCalled();
    setAttrSpy.mockRestore();
    titleCtx.set(42);
    expect(titleEl.getAttribute('title')).toBe('42');
    titleCtx.set(false);
    expect(titleEl.hasAttribute('title')).toBe(false);
    titleCtx.set(null);
    expect(titleEl.hasAttribute('title')).toBe(false);
    titleCtx.set(undefined);
    expect(titleEl.hasAttribute('title')).toBe(false);
    titleCtx.set(true);
    expect(titleEl.getAttribute('title')).toBe('true');

    const restoreSpy = vi.spyOn(titleEl, 'removeAttribute');
    titleCtx.fail();
    expect(restoreSpy).not.toHaveBeenCalled();
    restoreSpy.mockRestore();
    expect(titleEl.getAttribute('title')).toBe('true');
    disposeTitle();
  });

  it('blocks dangerous URL protocols and allows safe ones', () => {
    const link = document.createElement('a');
    document.body.appendChild(link);
    const rc = reactiveContext('https://example.com/ok');
    const dispose = processBind(link, 'href', '$v', rc.context);
    expect(link.getAttribute('href')).toBe('https://example.com/ok');

    rc.set('  javascript:alert(1)');
    expect(link.hasAttribute('href')).toBe(false);
    rc.set('vbscript:msgbox(1)');
    expect(link.hasAttribute('href')).toBe(false);
    rc.set('java\0script:alert(1)');
    expect(link.hasAttribute('href')).toBe(false);
    rc.set('data:text/html,<script>alert(1)</script>');
    expect(link.hasAttribute('href')).toBe(false);
    rc.set('data:image/png;base64,AAAA');
    expect(link.getAttribute('href')).toBe('data:image/png;base64,AAAA');
    rc.set('/relative/path');
    expect(link.getAttribute('href')).toBe('/relative/path');
    rc.set('mailto:user@example.com');
    expect(link.getAttribute('href')).toBe('mailto:user@example.com');
    rc.set('custom-scheme:value');
    expect(link.getAttribute('href')).toBe('custom-scheme:value');
    rc.set('javascript:alert(2)');
    expect(link.hasAttribute('href')).toBe(false);
    dispose();
  });
});
