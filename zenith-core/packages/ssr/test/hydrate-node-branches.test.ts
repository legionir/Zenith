// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { clearHydrationData, loadPreloadedState } from '../src';

describe('hydrate server-side guards', () => {
  it('returns null and no-ops when DOM globals are absent', () => {
    expect(typeof document).toBe('undefined');
    expect(loadPreloadedState()).toBeNull();
    expect(() => clearHydrationData()).not.toThrow();
  });
});
