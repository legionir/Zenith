import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  scheduleEffect,
  flushSync,
  afterFlush,
  clearScheduler,
  configureScheduler,
  setSchedulerHooks,
  registerSchedulerInstance,
  pendingEffectsByPriority,
  Priority,
} from '@zenith/scheduler';
import { ZenithError, onError } from '@zenith/errors';
import { _markErrorRouted } from '@zenith/errors/internal';
import { flushQueue } from '../src/scheduler-flush';
import {
  getEffectivePriority,
  resetSchedulerInstanceTrackingForTesting,
} from '../src/scheduler-state';

beforeEach(() => {
  clearScheduler();
  configureScheduler(null);
  setSchedulerHooks(null);
  resetSchedulerInstanceTrackingForTesting();
});

afterEach(() => {
  configureScheduler(null);
  setSchedulerHooks(null);
  resetSchedulerInstanceTrackingForTesting();
});

describe('scheduler internal branches', () => {
  it('ignores re-entrant flushQueue and flushSync calls while flushing', () => {
    const inner = vi.fn();
    scheduleEffect(() => {
      flushSync();
      flushQueue();
      inner();
    });
    flushSync();
    expect(inner).toHaveBeenCalledTimes(1);
  });

  it('delegates scheduling and flushing to a custom adapter', () => {
    const scheduled = vi.fn();
    const flush = vi.fn();
    configureScheduler({ schedule: scheduled, flush });
    const task = vi.fn();
    scheduleEffect(task, Priority.high);
    expect(scheduled).toHaveBeenCalledTimes(1);
    expect(task).not.toHaveBeenCalled();
    flushSync();
    expect(flush).toHaveBeenCalledTimes(1);
    expect(task).not.toHaveBeenCalled();
  });

  it('routes task failures of every shape through the hub and tolerates a throwing hook', () => {
    const seen: unknown[] = [];
    const off = onError((err) => seen.push(err));
    const hook = vi.fn(() => {
      throw new Error('hook boom');
    });
    setSchedulerHooks({ onError: hook });
    scheduleEffect(() => {
      throw new ZenithError({ code: 'ZEN-905', category: 'Runtime', message: 'z' });
    });
    scheduleEffect(() => {
      throw new Error('err');
    });
    scheduleEffect(() => {
      throw 'string-failure';
    });
    flushSync();
    expect(hook).toHaveBeenCalledTimes(3);
    expect(seen.length).toBeGreaterThanOrEqual(3);
    off();
  });

  it('does not re-emit errors that were already marked as routed', () => {
    const handler = vi.fn();
    const off = onError(handler);
    const routed = new Error('already routed');
    _markErrorRouted(routed);
    scheduleEffect(() => {
      throw routed;
    });
    flushSync();
    expect(handler).not.toHaveBeenCalled();
    off();
  });

  it('handles afterFlush callbacks that throw ZenithError, Error, and strings', () => {
    afterFlush(() => {
      throw new ZenithError({ code: 'ZEN-905', category: 'Runtime', message: 'cb' });
    });
    afterFlush(() => {
      throw new Error('cb');
    });
    afterFlush(() => {
      throw 'cb-string';
    });
    scheduleEffect(() => {});
    expect(() => flushSync()).not.toThrow();
  });

  it('counts only pending tasks matching the requested priority', () => {
    scheduleEffect(() => {}, Priority.normal);
    expect(pendingEffectsByPriority(Priority.normal)).toBe(1);
    expect(pendingEffectsByPriority(Priority.urgent)).toBe(0);
  });

  it('warns once for duplicate scheduler module instances', () => {
    expect(registerSchedulerInstance()).toBe(1);
    expect(registerSchedulerInstance({})).toBe(2);
    expect(registerSchedulerInstance({})).toBe(3);
  });

  it('creates a singleton when the global symbol is absent', () => {
    const key = Symbol.for('zenith.scheduler.state.v1');
    const g = globalThis as unknown as Record<symbol, unknown>;
    const original = g[key];
    delete g[key];
    try {
      expect(registerSchedulerInstance({})).toBe(2);
    } finally {
      if (original === undefined) delete g[key];
      else g[key] = original;
    }
  });

  it('ages stale tasks toward higher priority', () => {
    const stale = { priority: Priority.low, createdAt: Date.now() - 5000 } as never;
    expect(getEffectivePriority(stale)).toBeLessThan(Priority.low);
    const fresh = { priority: Priority.normal, createdAt: Date.now() } as never;
    expect(getEffectivePriority(fresh)).toBe(Priority.normal);
  });
});
