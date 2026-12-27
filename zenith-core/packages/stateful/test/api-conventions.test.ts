// @vitest-environment jsdom
//
// #117 — یک مسیر نصب برای stateful: مسیر canonical `ZenithStatefulPlugin`
// (از طریق Zen.use یا install مستقیم) است.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { hasCustomDirective, clearCustomDirectives } from '@zenith/runtime';
import { ZenithStatefulPlugin } from '../src/index';

const TAGS = ['zen-resource-view', 'zen-action-button', 'zen-auth-view'];

describe('#117 stateful single install path', () => {
  beforeEach(() => {
    clearCustomDirectives();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    clearCustomDirectives();
  });

  it('canonical plugin.install registers all three tags without deprecation warnings', () => {
    ZenithStatefulPlugin.install({} as never, {});
    for (const tag of TAGS) expect(hasCustomDirective(tag)).toBe(true);
    expect(
      (console.warn as ReturnType<typeof vi.fn>).mock.calls.filter((c) =>
        String(c[0]).includes('ZEN-DEPR'),
      ),
    ).toHaveLength(0);
  });

  it('repeated install is safe and keeps directives registered', () => {
    ZenithStatefulPlugin.install({} as never, {});
    expect(() => ZenithStatefulPlugin.install({} as never, {})).not.toThrow();
    for (const tag of TAGS) expect(hasCustomDirective(tag)).toBe(true);
  });
});
