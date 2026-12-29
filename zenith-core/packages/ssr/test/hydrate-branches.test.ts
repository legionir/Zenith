// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { logger } from '@zenith/logger';
import { clearHydrationData, hydrate, loadPreloadedState } from '../src';

beforeEach(() => {
  document.body.innerHTML = '';
  clearHydrationData();
  vi.spyOn(logger, 'error').mockImplementation(() => {});
  vi.spyOn(logger, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  clearHydrationData();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('hydrate fallback branches', () => {
  it('uses an empty object when the preloaded script has no text', () => {
    const script = document.createElement('script');
    script.id = 'zenith-state';
    script.type = 'application/json';
    document.body.appendChild(script);
    expect(loadPreloadedState()).toEqual({});
  });

  it('fails cleanly when window state is absent', async () => {
    const root = document.createElement('main');
    document.body.appendChild(root);
    const result = await hydrate(root);
    expect(result.success).toBe(false);
    expect(result.error).toContain('No __ZENITH_STATE__');
  });

  it('succeeds without a route or init callback and handles plain comments', async () => {
    const root = document.createElement('main');
    root.innerHTML = '<!----><!--not-a-marker--><p>plain</p>';
    document.body.appendChild(root);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = {};
    (window as unknown as Record<string, unknown>).__ZENITH_ROUTE__ = 'null';
    const result = await hydrate(root);
    expect(result.success).toBe(true);
    expect(result.serverComponentsSkipped).toBe(0);
  });

  it('reports non-Error init failures using their string form', async () => {
    const root = document.createElement('main');
    root.innerHTML = '<p>plain</p>';
    document.body.appendChild(root);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = {};
    const result = await hydrate(root, () => {
      throw 'plain-init-failure';
    });
    expect(result.success).toBe(false);
    expect(result.error).toBe('plain-init-failure');
  });

  it('skips server-component cleanup when createTreeWalker is unavailable', async () => {
    const root = document.createElement('main');
    root.innerHTML = '<p>plain</p>';
    document.body.appendChild(root);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = {};
    const doc = document as unknown as { createTreeWalker?: unknown };
    const original = doc.createTreeWalker;
    doc.createTreeWalker = undefined;
    try {
      const result = await hydrate(root);
      expect(result).toHaveProperty('success');
    } finally {
      doc.createTreeWalker = original;
    }
  });

  it('pairs nested markers, mismatched closes, used closes, empty names and unmatched opens', async () => {
    const root = document.createElement('main');
    root.innerHTML = [
      '<!--other-->',
      '<!---->',
      '<!--zenith-server-component:A-->',
      '<!--zenith-server-component:A-->',
      'text-node',
      '<span class="kept" zen-bind:title="$title" data-other="x">inner</span>',
      '<!--/zenith-server-component:B-->',
      '<!--/zenith-server-component:A-->',
      '<!--/zenith-server-component:A-->',
      '<!--zenith-server-component:C-->',
      '<!--/zenith-server-component:-->',
      '<!--zenith-server-component:D-->',
    ].join('');
    document.body.appendChild(root);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = { title: 'hello' };
    const result = await hydrate(root);
    expect(result.success).toBe(true);
    const span = root.querySelector('span')!;
    expect(span.hasAttribute('zen-bind:title')).toBe(false);
    expect(span.getAttribute('class')).toBe('kept');
    expect(span.getAttribute('data-other')).toBe('x');
  });
});
