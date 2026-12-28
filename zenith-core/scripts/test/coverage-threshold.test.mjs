import { describe, it, expect } from 'vitest';
import config from '../../vitest.config';

describe('CI coverage thresholds (#29, Z-18)', () => {
  it('enforces >= 70% statement coverage globally and >= 80% per sensitive and core package', () => {
    const coverage = config.test?.coverage;
    expect(coverage).toBeDefined();
    expect(coverage.provider).toBe('v8');
    expect(coverage.thresholds?.statements).toBeGreaterThanOrEqual(70);
    for (const pkg of [
      'security',
      'auth',
      'auth-oauth',
      'ssr',
      'runtime',
      'http',
      'storage',
      'schema',
      'state',
      'scheduler',
      'expressions',
      'compiler',
    ]) {
      expect(
        coverage.thresholds?.[`packages/${pkg}/src/**`]?.statements,
        pkg,
      ).toBeGreaterThanOrEqual(80);
    }
  });
});
