// packages/runtime/test/stateful-optimistic.test.ts
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { signal } from '@zenith/state';
import { clearActions, registerAction } from '../src/index';
import { processStatefulButton } from '../src/directives/stateful-button';
import { processOptimistic } from '../src/directives/optimistic';

async function flushMicrotasks(times = 4): Promise<void> {
  for (let i = 0; i < times; i++) await Promise.resolve();
}

beforeEach(() => {
  document.body.innerHTML = '';
  document.getElementById('zenith-stateful-button-styles')?.remove();
  clearActions();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  clearActions();
  document.body.innerHTML = '';
  document.getElementById('zenith-stateful-button-styles')?.remove();
});

describe('@zenith/runtime zen-button', () => {
  it('handles parentless elements and builds a button with copied attributes', () => {
    const orphan = document.createElement('span');
    const cleanupOrphan = processStatefulButton(orphan, 'save', null, {});
    cleanupOrphan();

    const host = document.createElement('div');
    const el = document.createElement('span');
    el.setAttribute('zen-button', 'save');
    el.setAttribute('data-loading-text', 'Saving...');
    el.setAttribute('title', 'Save record');
    el.setAttribute('zen-other', 'skip');
    el.textContent = '  Save  ';
    host.appendChild(el);
    document.body.appendChild(host);

    const cleanup = processStatefulButton(el, 'save', null, {});
    const button = host.querySelector('button') as HTMLButtonElement;
    expect(button).toBeTruthy();
    expect(button.type).toBe('button');
    expect(button.className).toBe('zenith-stateful-button');
    expect(button.getAttribute('title')).toBe('Save record');
    expect(button.hasAttribute('zen-other')).toBe(false);
    expect(button.hasAttribute('zen-button')).toBe(false);
    expect(button.querySelector('.zenith-stateful-button__label')!.textContent).toBe('Save');
    expect(button.querySelector('.zenith-stateful-button__spinner') as HTMLElement).toBeTruthy();
    expect(
      (button.querySelector('.zenith-stateful-button__spinner') as HTMLElement).style.display,
    ).toBe('none');
    expect(document.querySelectorAll('#zenith-stateful-button-styles').length).toBe(1);

    // Second button reuses the injected style element.
    const el2 = document.createElement('span');
    el2.textContent = '';
    host.appendChild(el2);
    const cleanup2 = processStatefulButton(el2, 'save', '  Working  ', {});
    expect(host.querySelectorAll('button').length).toBe(2);
    expect(document.querySelectorAll('#zenith-stateful-button-styles').length).toBe(1);
    expect(
      host.querySelectorAll('button')[1]!.querySelector('.zenith-stateful-button__label')!
        .textContent,
    ).toBe('Submit');
    cleanup();
    cleanup2();
    expect(host.querySelectorAll('button').length).toBe(0);
  });

  it('runs loading → success → idle, ignores double clicks and passes action context', async () => {
    vi.useFakeTimers();
    const host = document.createElement('div');
    const el = document.createElement('span');
    el.setAttribute('zen-button', 'save');
    el.textContent = 'Save';
    host.appendChild(el);
    document.body.appendChild(host);

    let resolveAction!: () => void;
    const actionPromise = new Promise<void>((resolve) => {
      resolveAction = resolve;
    });
    let calls = 0;
    let capturedContext: Record<string, unknown> | null = null;
    registerAction('save', async (ctx: Record<string, unknown>) => {
      calls += 1;
      capturedContext = ctx;
      await actionPromise;
    });

    const context = { item: 42 };
    const cleanup = processStatefulButton(el, 'save', 'Saving...', context);
    const button = host.querySelector('button') as HTMLButtonElement;
    const label = button.querySelector('.zenith-stateful-button__label') as HTMLElement;
    const spinner = button.querySelector('.zenith-stateful-button__spinner') as HTMLElement;

    button.click();
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('data-state')).toBe('loading');
    expect(label.textContent).toBe('Saving...');
    expect(spinner.style.display).toBe('');
    expect(calls).toBe(1);
    expect(capturedContext).toMatchObject({ state: context, element: button });
    expect((capturedContext as unknown as { event: MouseEvent }).event).toBeTruthy();

    button.click(); // ignored while loading
    expect(calls).toBe(1);

    resolveAction();
    await flushMicrotasks();
    expect(button.disabled).toBe(false);
    expect(button.getAttribute('data-state')).toBe('success');
    expect(label.textContent).toBe('✓');
    expect(spinner.style.display).toBe('none');

    vi.advanceTimersByTime(1500);
    expect(button.getAttribute('data-state')).toBe('idle');
    expect(label.textContent).toBe('Save');
    cleanup();
  });

  it('enters error on rejection and missing actions, resets timer and cleans up', async () => {
    vi.useFakeTimers();
    const host = document.createElement('div');
    document.body.appendChild(host);

    const makeButton = (action: string): { button: HTMLButtonElement; cleanup: () => void } => {
      const el = document.createElement('span');
      el.setAttribute('zen-button', action);
      el.textContent = 'Go';
      host.appendChild(el);
      const cleanup = processStatefulButton(el, action, null, {});
      return { button: host.querySelector('button:last-of-type') as HTMLButtonElement, cleanup };
    };

    registerAction('explode', async () => {
      throw new Error('action failed');
    });
    const failing = makeButton('explode');
    failing.button.click();
    await flushMicrotasks();
    expect(failing.button.getAttribute('data-state')).toBe('error');
    expect(failing.button.querySelector('.zenith-stateful-button__label')!.textContent).toBe('✕');
    expect(failing.button.disabled).toBe(false);
    vi.advanceTimersByTime(1500);
    expect(failing.button.getAttribute('data-state')).toBe('idle');
    failing.cleanup();

    const missing = makeButton('does-not-exist');
    missing.button.click();
    await flushMicrotasks();
    expect(missing.button.getAttribute('data-state')).toBe('error');
    expect(missing.button.querySelector('.zenith-stateful-button__label')!.textContent).toBe('✕');
    // Dispose before timer fires: cancels the pending reset and removes the button.
    missing.cleanup();
    expect(missing.button.parentElement).toBeNull();
    vi.advanceTimersByTime(2000);

    // Cleanup without any prior click is also safe.
    const unused = makeButton('does-not-exist');
    unused.cleanup();
  });

  it('is a no-op when document is unavailable', () => {
    const el = document.createElement('span');
    const host = document.createElement('div');
    host.appendChild(el);
    const originalDocument = globalThis.document;
    Object.defineProperty(globalThis, 'document', { configurable: true, value: undefined });
    try {
      const cleanup = processStatefulButton(el, 'save', null, {});
      expect(typeof cleanup).toBe('function');
      cleanup();
    } finally {
      Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: originalDocument,
      });
    }
  });
});

describe('@zenith/runtime zen-optimistic', () => {
  function makeEl(attrs: Record<string, string>, text = '+1'): HTMLButtonElement {
    const el = document.createElement('button');
    el.textContent = text;
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    document.body.appendChild(el);
    return el;
  }

  it('applies the optimistic update and keeps it on action success', async () => {
    const count = signal(0);
    const context = { $count: count };
    const state = { total: 1 };
    let captured: Record<string, unknown> | null = null;
    registerAction('increment', async (ctx: Record<string, unknown>) => {
      captured = ctx;
    });
    const el = makeEl({
      'zen-optimistic': '$count.set($count.get() + 1)',
      'data-rollback': '$count.set($count.get() - 1)',
      'data-action': 'increment',
    });
    const cleanup = processOptimistic(
      el,
      '$count.set($count.get() + 1)',
      '$count.set($count.get() - 1)',
      context,
      state,
    );
    expect(el.hasAttribute('zen-optimistic')).toBe(false);
    expect(el.hasAttribute('data-rollback')).toBe(false);

    el.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
    expect(captured).toMatchObject({ state, element: el });
    expect((captured as unknown as { event: Event }).event).toBeTruthy();

    cleanup();
    el.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
  });

  it('rolls back when action is missing, when it rejects, and tolerates rollback failures', async () => {
    const count = signal(0);
    const context = { $count: count };
    const el = makeEl({
      'data-action': 'missing',
      'data-rollback': '$count.set($count.get() - 1)',
    });
    const cleanup = processOptimistic(
      el,
      '$count.set($count.get() + 1)',
      '$count.set($count.get() - 1)',
      context,
      {},
    );
    el.click();
    await flushMicrotasks();
    expect(count.get()).toBe(0);
    cleanup();

    registerAction('reject', async () => {
      throw new Error('rejected');
    });
    const rejected = makeEl({ 'data-action': 'reject' });
    const cleanupRejected = processOptimistic(
      rejected,
      '$count.set($count.get() + 1)',
      '$count.set($count.get() - 1)',
      context,
      {},
    );
    rejected.click();
    await flushMicrotasks();
    expect(count.get()).toBe(0);
    cleanupRejected();

    // Missing action + throwing rollback: error is reported, optimistic value stays.
    const brokenRollback = makeEl({ 'data-action': 'missing' });
    const cleanupBroken = processOptimistic(
      brokenRollback,
      '$count.set($count.get() + 1)',
      '$count.nope()',
      context,
      {},
    );
    brokenRollback.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
    cleanupBroken();

    // Action rejection + throwing rollback covers the action catch branch.
    count.set(0);
    const rejectingBroken = makeEl({ 'data-action': 'reject' });
    const cleanupRejectingBroken = processOptimistic(
      rejectingBroken,
      '$count.set($count.get() + 1)',
      '$count.nope()',
      context,
      {},
    );
    rejectingBroken.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
    cleanupRejectingBroken();

    // Action rejection without any rollback expression keeps the optimistic value.
    count.set(0);
    const noRollback = makeEl({ 'data-action': 'reject' });
    const cleanupNoRollback = processOptimistic(
      noRollback,
      '$count.set($count.get() + 1)',
      null,
      context,
      {},
    );
    noRollback.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
    cleanupNoRollback();
  });

  it('handles expression failures, missing data-action and action timeout rollback', async () => {
    const count = signal(0);
    const context = { $count: count };
    const failing = makeEl({ 'data-action': 'any' });
    const cleanupFailing = processOptimistic(failing, '$count.nope()', null, context, {});
    failing.click();
    await flushMicrotasks();
    expect(count.get()).toBe(0);
    cleanupFailing();

    const noAction = makeEl({});
    const cleanupNoAction = processOptimistic(
      noAction,
      '$count.set($count.get() + 1)',
      null,
      context,
      {},
    );
    noAction.click();
    await flushMicrotasks();
    expect(count.get()).toBe(1);
    cleanupNoAction();

    vi.useFakeTimers();
    count.set(0);
    registerAction('hang', () => new Promise(() => {}));
    const hanging = makeEl({ 'data-action': 'hang' });
    const cleanupHanging = processOptimistic(
      hanging,
      '$count.set($count.get() + 1)',
      '$count.set($count.get() - 1)',
      context,
      {},
    );
    hanging.click();
    await Promise.resolve();
    expect(count.get()).toBe(1);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(count.get()).toBe(0);
    cleanupHanging();
  });
});
