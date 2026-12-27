// Canonical scheduler queue API (`scheduleEffect`).
import { describe, it, expect, beforeEach } from 'vitest';
import {
  scheduleEffect,
  flushSync,
  pendingEffectCount,
  clearScheduler,
  Priority,
} from '../src/scheduler';

describe('scheduleEffect queue behavior', () => {
  beforeEach(() => {
    clearScheduler();
  });

  it('queues an effect once and flushes it on flushSync', () => {
    let ran = 0;
    const fn = () => ran++;
    scheduleEffect(fn);
    scheduleEffect(fn);
    expect(pendingEffectCount()).toBe(1);
    flushSync();
    expect(ran).toBe(1);
  });

  it('honors priority and disposed callbacks', () => {
    let ran = 0;
    scheduleEffect(
      () => ran++,
      Priority.idle,
      () => true,
    );
    expect(pendingEffectCount()).toBe(1);
    flushSync();
    expect(ran).toBe(0);
  });
});
