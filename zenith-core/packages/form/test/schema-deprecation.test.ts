// Z-21 — legacy form schema adapters were removed in 2.0; codes stay reserved.
import { describe, it, expect } from 'vitest';
import * as form from '../src/index';

describe('form schema adapters are removed (ZEN-DEPR-016..018 reserved)', () => {
  it('removed adapters are no longer exported from the package', () => {
    for (const name of ['fromZod', 'validateWithZod', 'fromJsonSchema'] as const) {
      expect(name in form).toBe(false);
    }
  });

  it('DEPRECATION_CODES in @zenith/errors keeps 016..018 reserved with removedIn 2.0.0', async () => {
    const { DEPRECATION_CODES } = await import('@zenith/errors');
    expect(DEPRECATION_CODES['ZEN-DEPR-016'].replacement).toContain('@zenith/schema');
    expect(DEPRECATION_CODES['ZEN-DEPR-017'].replacement).toContain('@zenith/schema/zod');
    expect(DEPRECATION_CODES['ZEN-DEPR-018'].replacement).toContain('@zenith/schema/json-schema');
    for (const c of ['ZEN-DEPR-016', 'ZEN-DEPR-017', 'ZEN-DEPR-018']) {
      expect(DEPRECATION_CODES[c].removedIn).toBe('2.0.0');
    }
  });
});
