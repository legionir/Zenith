// packages/feature-flags/test/flags-extra.test.ts
// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { createFlags, flagsPlugin, stableHashRollout } from '../src/index';

describe('@zenith/feature-flags edge inputs', () => {
  it('bootstraps static data, merges async refresh and rejects failing sources', async () => {
    const flags = createFlags({
      source: async () => ({ remote: true }),
      bootstrap: { boot: true, stale: false },
      refreshInterval: 0,
    });
    expect(flags.flag('boot').get()).toBe(true);
    expect(flags.flag('stale').get()).toBe(false);
    await flags.refresh();
    expect(flags.flag('remote').get()).toBe(true);
    flags.dispose();

    const failing = createFlags({
      source: async () => {
        throw new Error('offline');
      },
      refreshInterval: 0,
    });
    await expect(failing.refresh()).rejects.toMatchObject({ code: 'ZEN-2202' });
    failing.dispose();
  });

  it('clamps rollout percentages and supports the random rollout mode', () => {
    const rollouts = createFlags({
      source: {
        always: { enabled: true, rollout: 150 },
        never: { enabled: true, rollout: -5 },
        middle: { enabled: true, rollout: 50 },
      },
      context: { userId: 'user-1' },
      rollout: 'hash',
    });
    expect(rollouts.flag('always').get()).toBe(true);
    expect(rollouts.flag('never').get()).toBe(false);
    expect(typeof rollouts.flag('middle').get()).toBe('boolean');
    expect(stableHashRollout('x', 'user-1')).toBeGreaterThanOrEqual(0);
    expect(stableHashRollout('x', 'user-1')).toBeLessThan(100);

    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.99);
    try {
      const random = createFlags({
        source: { middle: { enabled: true, rollout: 50 } },
        rollout: 'random',
      });
      expect(random.flag('middle').get()).toBe(false);
      random.dispose();
    } finally {
      randomSpy.mockRestore();
    }
    rollouts.dispose();
  });

  it('treats invalid flag names/undefined values safely and disposes idempotently', () => {
    const flags = createFlags({ source: {} });
    expect(flags.flag('missing', true).get()).toBe(true);
    expect(flags.flag('missing').get()).toBe(true);
    expect(flags.variant('missing').get()).toBeNull();
    flags.dispose();
    flags.dispose();

    const plugin = flagsPlugin({ source: {} });
    const provided = new Map<unknown, unknown>();
    const cleanup = plugin.install({ provide: (k, v) => provided.set(k, v) } as never);
    expect(typeof cleanup).toBe('function');
    cleanup?.();
  });
});
