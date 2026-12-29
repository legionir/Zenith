// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { scheduleEffect } from '@zenith/scheduler';
import { logger } from '@zenith/logger';
import { Zen } from '../src';
import { isStrictParityEnabled, setStrictParity } from '../src/parity-check';
import { createPerformanceMonitor } from '../src/performance';
import { createFlush } from '../src/flush';
import { injectCloakStyle, removeCloakStyle } from '../src/cloak';
import { registerCustomDirective } from '../src/custom-directives';
import type { ZenithReloadGlobal, ZenithRootElement } from '../src/host-types';

const roots: HTMLElement[] = [];
const env = globalThis as {
  __ZENITH_DEV__?: boolean;
  __ZENITH__?: { root?: unknown };
  __ZENITH_RELOAD__?: (changedPath?: string) => void;
};

function root(): ZenithRootElement {
  const element = document.createElement('main');
  document.body.append(element);
  roots.push(element);
  return element;
}

afterEach(() => {
  for (const element of roots.splice(0)) Zen.stop(element);
  Zen.perf.clear();
  setStrictParity(false);
  delete env.__ZENITH_DEV__;
  delete env.__ZENITH__;
  delete env.__ZENITH_RELOAD__;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('runtime startup lifecycle branches', () => {
  it('handles previous teardown errors and existing disposers', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    const first = root();
    const existing = vi.fn(() => {
      throw new Error('old teardown');
    });
    const dispose = vi.fn();
    first.__zenithDelegationTeardown = existing;
    first.__zenithDisposes = [dispose];
    Zen.start(first, {}, { devtools: false, ssr: { preloadState: false } });
    expect(existing).toHaveBeenCalled();
    expect(dispose).toHaveBeenCalled();
    expect(warn).toHaveBeenCalled();

    env.__ZENITH_DEV__ = false;
    const second = root();
    second.__zenithDelegationTeardown = () => {
      throw 'string teardown';
    };
    Zen.start(second, {}, { devtools: false, ssr: { preloadState: false } });
  });

  it('enables strict parity and registers an error handler when requested', () => {
    const element = root();
    const onError = vi.fn();
    Zen.start(
      element,
      {},
      {
        devtools: false,
        ssr: { preloadState: false },
        strictParity: true,
        onError,
      },
    );
    expect(isStrictParityEnabled()).toBe(true);
  });

  it('preloads and validates server state, including mismatches and bad JSON', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    const script = document.createElement('script');
    script.id = 'zenith-state';
    script.type = 'application/json';
    document.body.appendChild(script);

    const noScriptRoot = root();
    script.remove();
    Zen.start(noScriptRoot, {}, { devtools: false });

    document.body.appendChild(script);
    script.textContent = JSON.stringify({ value: 'server' });
    const matching = root();
    Zen.start(
      matching,
      { value: 'server' },
      {
        devtools: false,
        ssr: { validateHydration: true },
      },
    );

    const mismatching = root();
    const state: Record<string, unknown> = { value: 'client' };
    Zen.start(mismatching, state, { devtools: false, ssr: { validateHydration: true } });
    expect(state.value).toBe('server');
    expect(warn).toHaveBeenCalledWith(
      '[Zenith] Hydration mismatch: client and server state differ',
    );

    script.textContent = '';
    const empty = root();
    Zen.start(empty, {}, { devtools: false, ssr: { validateHydration: true } });

    script.textContent = '{bad-json';
    const invalid = root();
    expect(() =>
      Zen.start(invalid, {}, { devtools: false, ssr: { validateHydration: true } }),
    ).not.toThrow();
    script.remove();
  });

  it('supports custom delegation roots and HMR reload paths', () => {
    vi.spyOn(logger, 'warn').mockImplementation(() => {});
    vi.spyOn(logger, 'debug').mockImplementation(() => {});
    const element = root();
    Zen.start(
      element,
      {},
      {
        devtools: false,
        ssr: { preloadState: false },
        delegationRoot: element,
      },
    );
    const reload = (globalThis as ZenithReloadGlobal).__ZENITH_RELOAD__;
    expect(reload).toBeTypeOf('function');
    const stopSpy = vi.spyOn(Zen, 'stop');
    const startSpy = vi.spyOn(Zen, 'start');
    reload?.('changed.html');
    reload?.();
    expect(stopSpy).toHaveBeenCalled();
    expect(startSpy).toHaveBeenCalled();
    // starting again while a previous reload function exists exercises the overwrite warning
    Zen.start(root(), {}, { devtools: false, ssr: { preloadState: false } });
  });
});

describe('runtime helper branches', () => {
  it('reports errors with default and explicit options', () => {
    Zen.reportError('plain failure');
    Zen.reportError('custom failure', { category: 'Security', severity: 'warning' });
    expect(Zen.getErrors().length).toBeGreaterThanOrEqual(2);
  });

  it('toggles performance monitoring and works without global performance', () => {
    env.__ZENITH_DEV__ = false;
    const monitor = createPerformanceMonitor();
    expect(monitor.enabled).toBe(false);
    monitor.mark('x');
    expect(monitor.measure('x')).toBeUndefined();

    monitor.enabled = true;
    vi.stubGlobal('performance', undefined);
    monitor.mark('x');
    const entry = monitor.measure('x');
    expect(entry?.name).toBe('x');
    expect(monitor.measure('x')).toBeUndefined();
    expect(monitor.getReport().some((m) => m.name === 'x')).toBe(true);
    monitor.clear();
    expect(monitor.getReport()).toEqual([]);
  });

  it('handles reentrant flush calls in dev and non-dev modes', () => {
    vi.spyOn(logger, 'warn').mockImplementation(() => {});
    const flush = createFlush();
    let nested = false;
    scheduleEffect(() => {
      nested = true;
      flush();
    });
    flush();
    expect(nested).toBe(true);

    env.__ZENITH_DEV__ = false;
    const quietFlush = createFlush();
    let nestedQuiet = false;
    scheduleEffect(() => {
      nestedQuiet = true;
      quietFlush();
    });
    quietFlush();
    expect(nestedQuiet).toBe(true);
  });

  it('injects and removes cloak styles across detached and missing head states', () => {
    const style = document.createElement('style');
    style.id = 'zenith-cloak-style';
    document.body.appendChild(style);
    expect(injectCloakStyle(Zen)).toBe(true);
    expect(document.getElementById('zenith-cloak-style')?.parentNode).toBe(document.head);
    expect(injectCloakStyle(Zen)).toBe(false);
    removeCloakStyle();
    removeCloakStyle();
    expect(document.getElementById('zenith-cloak-style')).toBeNull();

    vi.stubGlobal('document', { head: null });
    expect(injectCloakStyle(Zen)).toBe(false);
    expect(() => removeCloakStyle()).not.toThrow();
  });

  it('warns for invalid plugins and non-Error plugin failures', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    const error = vi.spyOn(logger, 'error').mockImplementation(() => {});
    expect(Zen.use({ name: 'broken' } as never)).toBe(Zen);
    expect(warn).toHaveBeenCalled();
    Zen.use({
      name: 'string-install-failure',
      install: () => {
        throw 'plain';
      },
    });
    expect(error).toHaveBeenCalled();
    // duplicate installed plugin warning in dev mode
    const install = vi.fn();
    Zen.use({ name: 'dup-plugin', install });
    Zen.use({ name: 'dup-plugin', install });
    expect(install).toHaveBeenCalledTimes(1);
  });

  it('validates custom directives and falls back to the default attribute', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    expect(registerCustomDirective('', () => () => {})).toBeTypeOf('function');
    const cleanup = registerCustomDirective('x-empty-attr', {
      handler: () => () => {},
      attributeName: '',
    });
    cleanup();
    cleanup();
    expect(warn).toHaveBeenCalled();
    expect(registerCustomDirective('x-bad', null as never)).toBeTypeOf('function');
  });

  it('clears devtools global only when it belongs to the stopped root', () => {
    const element = root();
    const other = root();
    Zen.start(element, {}, { devtools: false, ssr: { preloadState: false } });
    env.__ZENITH__ = { root: other };
    Zen.stop(element);
    expect(env.__ZENITH__).toBeDefined();

    const third = root();
    Zen.start(third, {}, { devtools: false, ssr: { preloadState: false } });
    env.__ZENITH__ = { root: third };
    Zen.stop(third);
    expect(env.__ZENITH__).toBeUndefined();
  });
});
