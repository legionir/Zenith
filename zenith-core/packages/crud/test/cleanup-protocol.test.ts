// @vitest-environment jsdom
//
// #116 — CrudEngine: dispose idempotency +
// نشت disposes (بعد از dispose آرایهٔ internal خالی می‌شود).
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { CrudEngine } from '../src/crud-engine';
import { createResource, resetResourceRegistry } from '@zenith/resource';

describe('#116 CrudEngine dispose/cleanup', () => {
  beforeEach(() => {
    resetDeprecationWarnings();
    resetResourceRegistry();
    createResource('crud116', { url: '/api/items' });
  });
  afterEach(() => {
    resetDeprecationWarnings();
    resetResourceRegistry();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test mutates a host global to exercise this runtime branch
    delete (globalThis as any).__ZENITH_DEV__;
  });

  function makeEngine(): CrudEngine {
    const host = document.createElement('div');
    document.body.appendChild(host);
    return new CrudEngine({ resource: 'crud116', columns: [{ field: 'name' }] }, host);
  }

  it('dispose() drains internal disposes and is idempotent', () => {
    const engine = makeEngine();
    engine.dispose();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    expect((engine as any).disposes).toHaveLength(0); // نشت = صفر
    expect(() => engine.dispose()).not.toThrow();
    expect(() => engine.dispose()).not.toThrow();
  });
});
