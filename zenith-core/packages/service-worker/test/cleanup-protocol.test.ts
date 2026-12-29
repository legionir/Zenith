// @vitest-environment jsdom
//
// #116 — SWController: dispose() یک متد رسمی idempotent است.
// تست نشت: listenerهای controllerchange پس از dispose باید remove شوند.
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { registerSW, type SWController } from '../src/index';

function mockNavigatorSW() {
  const added: Array<{ type: string; fn: EventListener }> = [];
  const removed: Array<{ type: string; fn: EventListener }> = [];
  const sw = {
    addEventListener: (type: string, fn: EventListener) => added.push({ type, fn }),
    removeEventListener: (type: string, fn: EventListener) => removed.push({ type, fn }),
    register: () =>
      Promise.resolve({
        waiting: null,
        addEventListener: () => {},
        removeEventListener: () => {},
      }),
    controller: null,
  };
  Object.defineProperty(window.navigator, 'serviceWorker', {
    value: sw,
    configurable: true,
  });
  return { added, removed };
}

describe('#116 SWController dispose', () => {
  let hooks: ReturnType<typeof mockNavigatorSW>;
  beforeEach(() => {
    resetDeprecationWarnings();
    hooks = mockNavigatorSW();
  });
  afterEach(() => {
    resetDeprecationWarnings();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test mutates a host global to exercise this runtime branch
    delete (globalThis as any).__ZENITH_DEV__;
  });

  it('dispose() removes registered listeners and is idempotent', () => {
    const ctl = registerSW('/sw.js') as SWController;
    expect(ctl.supported).toBe(true);
    expect(hooks.added.some((a) => a.type === 'controllerchange')).toBe(true);
    ctl.dispose();
    expect(hooks.removed.some((r) => r.type === 'controllerchange')).toBe(true);
    const removals = hooks.removed.length;
    ctl.dispose(); // دوباره: listener دیگری remove نمی‌شود (idempotent)
    expect(hooks.removed.length).toBe(removals);
  });
});
