import { afterEach, describe, expect, it, vi } from 'vitest';
import { isDevMode } from '../src/dev-mode';

const env = globalThis as { __ZENITH_DEV__?: boolean };

afterEach(() => {
  delete env.__ZENITH_DEV__;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('isDevMode environment detection', () => {
  it('honors the explicit global flag first', () => {
    env.__ZENITH_DEV__ = false;
    expect(isDevMode()).toBe(false);
    env.__ZENITH_DEV__ = true;
    expect(isDevMode()).toBe(true);
    delete env.__ZENITH_DEV__;
  });

  it('falls back to NODE_ENV when the build DEV flag is false', () => {
    vi.stubEnv('DEV', false);
    vi.stubEnv('NODE_ENV', 'development');
    expect(isDevMode()).toBe(true);
    vi.stubEnv('NODE_ENV', 'production');
    expect(isDevMode()).toBe(true);
  });

  it('detects the query parameter and every local hostname shape', () => {
    vi.stubEnv('DEV', false);
    vi.stubEnv('NODE_ENV', 'production');

    vi.stubGlobal('window', { location: { search: '?zenith_dev=1', hostname: 'example.com' } });
    expect(isDevMode()).toBe(true);

    for (const hostname of ['localhost', '127.0.0.1', '::1', 'app.local']) {
      vi.stubGlobal('window', { location: { search: '', hostname } });
      expect(isDevMode()).toBe(true);
    }

    vi.stubGlobal('window', { location: { search: '', hostname: 'example.com' } });
    expect(isDevMode()).toBe(true);

    vi.stubGlobal('window', { location: {} });
    expect(isDevMode()).toBe(true);

    vi.stubGlobal('window', {});
    expect(isDevMode()).toBe(true);

    vi.unstubAllGlobals();
    expect(isDevMode()).toBe(true);
  });
});
