// @vitest-environment node
import { EventEmitter } from 'node:events';
import { describe, expect, it, vi } from 'vitest';
import { ZenithError } from '@zenith/errors';
import { createFetchHandler, createNodeHandler } from '../src';

const TEMPLATE = '<main><h1>Adapter branch</h1></main>';

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

function nodeResponse(overrides: Record<string, unknown> = {}) {
  return Object.assign(new EventEmitter(), {
    statusCode: 200,
    writableEnded: false,
    setHeader: vi.fn(),
    end: vi.fn(),
    destroy: vi.fn(),
    ...overrides,
  });
}

describe('Node SSR adapter branches', () => {
  it('serves default, custom and disabled health endpoints and handles fallback URLs', async () => {
    const defaultRes = nodeResponse();
    await createNodeHandler({ template: TEMPLATE })({ url: '/healthz' }, defaultRes);
    expect(defaultRes.statusCode).toBe(200);
    expect(defaultRes.end.mock.calls[0]![0]).toBe(JSON.stringify({ status: 'ok' }));

    const customRes = nodeResponse();
    await createNodeHandler({ template: TEMPLATE, health: '/ready' })({ url: '/ready' }, customRes);
    expect(customRes.end.mock.calls[0]![0]).toBe(JSON.stringify({ status: 'ok' }));

    const disabledRes = nodeResponse();
    await createNodeHandler({ template: TEMPLATE, health: false })(
      { url: '/healthz' },
      disabledRes,
    );
    expect(disabledRes.end.mock.calls[0]![0]).toContain('Adapter branch');

    const emptyUrlRes = nodeResponse();
    await createNodeHandler({ template: TEMPLATE })({}, emptyUrlRes);
    expect(emptyUrlRes.statusCode).toBe(200);

    const queryOnlyRes = nodeResponse();
    await createNodeHandler({ template: TEMPLATE })({ url: '?only=query' }, queryOnlyRes);
    expect(queryOnlyRes.statusCode).toBe(200);
  });

  it('accepts function head/i18n/state options and forwards the raw url', async () => {
    const res = nodeResponse();
    const state = vi.fn((url: string) => ({ value: url }));
    const head = vi.fn(() => ({ title: 'Node Function Head', meta: [] }));
    const i18n = vi.fn(() => ({ locale: 'fa', messages: { hello: 'سلام' } }));
    await createNodeHandler({
      template: '<main><h2 zen-text="$value"></h2></main>',
      state,
      head,
      i18n,
    })({ url: '/docs?tab=1' }, res);
    expect(state).toHaveBeenCalledWith('/docs?tab=1');
    expect(head).toHaveBeenCalledWith('/docs?tab=1');
    expect(i18n).toHaveBeenCalledWith('/docs?tab=1');
    const html = res.end.mock.calls[0]![0];
    expect(html).toContain('/docs?tab=1');
    expect(html).toContain('Node Function Head');
    expect(html).toContain('__ZENITH_I18N__');
  });

  it('does not abort when close fires after the response already ended', async () => {
    const entered = deferred<void>();
    const state = deferred<Record<string, unknown>>();
    const req = Object.assign(new EventEmitter(), { url: '/' });
    const res = nodeResponse();
    const handling = createNodeHandler({
      template: TEMPLATE,
      state: () => {
        entered.resolve();
        return state.promise;
      },
    })(req, res);
    await entered.promise;
    res.writableEnded = true;
    res.emit('close');
    state.resolve({});
    await handling;
    expect(res.end).toHaveBeenCalled();
    expect(res.statusCode).toBe(200);
  });

  it('maps timeouts to 503 and invokes the error observer', async () => {
    const onError = vi.fn();
    const res = nodeResponse();
    await createNodeHandler({
      template: TEMPLATE,
      state: () => new Promise<Record<string, unknown>>(() => {}),
      timeout: 10,
      onError,
    })({ url: '/' }, res);
    expect(res.statusCode).toBe(503);
    expect(res.end.mock.calls[0]![0]).toBe('Render timeout');
    expect(onError).toHaveBeenCalledTimes(1);
    const observed = onError.mock.calls[0]![0] as { code?: string };
    expect(observed.code).toBe('ZEN-1801');
  });

  it('reports 500 errors for thrown strings and coded objects and survives observer failures', async () => {
    const stringRes = nodeResponse();
    await createNodeHandler({
      template: TEMPLATE,
      state: () => {
        throw 'plain-state-error';
      },
    })({ url: '/' }, stringRes);
    expect(stringRes.statusCode).toBe(500);
    expect(stringRes.end.mock.calls[0]![0]).toBe('Internal Server Error');

    const codedRes = nodeResponse();
    await createNodeHandler({
      template: TEMPLATE,
      state: () => {
        throw { code: 'SOME_CODE' };
      },
    })({ url: '/' }, codedRes);
    expect(codedRes.statusCode).toBe(500);

    const observer = vi.fn(() => {
      throw new Error('observer failed');
    });
    const endedRes = nodeResponse({ writableEnded: true });
    await createNodeHandler({
      template: TEMPLATE,
      state: () => {
        throw 'source failure';
      },
      onError: observer,
    })({ url: '/' }, endedRes);
    expect(observer).toHaveBeenCalled();
    expect(endedRes.end).not.toHaveBeenCalled();

    const destroyedRes = nodeResponse({ destroyed: true });
    await createNodeHandler({
      template: TEMPLATE,
      state: () => {
        throw 'source failure';
      },
    })({ url: '/' }, destroyedRes);
    expect(destroyedRes.end).not.toHaveBeenCalled();

    const headersSentRes = nodeResponse({ headersSent: true });
    await createNodeHandler({
      template: TEMPLATE,
      state: () => {
        throw 'source failure';
      },
    })({ url: '/' }, headersSentRes);
    expect(headersSentRes.destroy).toHaveBeenCalled();
    expect(headersSentRes.end).not.toHaveBeenCalled();
  });
});

describe('Fetch SSR adapter branches', () => {
  it('serves default, custom and disabled health endpoints', async () => {
    const defaultRes = await createFetchHandler({ template: TEMPLATE })(
      new Request('https://example.test/healthz'),
    );
    expect(defaultRes.status).toBe(200);
    expect(await defaultRes.json()).toEqual({ status: 'ok' });

    const customRes = await createFetchHandler({ template: TEMPLATE, health: '/ready' })(
      new Request('https://example.test/ready'),
    );
    expect(customRes.status).toBe(200);

    const disabledRes = await createFetchHandler({ template: TEMPLATE, health: false })(
      new Request('https://example.test/healthz'),
    );
    expect(await disabledRes.text()).toContain('Adapter branch');
  });

  it('supports state/head/i18n functions with query forwarding', async () => {
    const res = await createFetchHandler({
      template: '<main><h2 zen-text="$path"></h2></main>',
      state: (url) => ({ path: url }),
      head: (path) => ({ title: `Fetch ${path}`, meta: [] }),
      i18n: () => ({ locale: 'ar', messages: {} }),
    })(new Request('https://example.test/docs?tab=2'));
    const html = await res.text();
    expect(html).toContain('/docs?tab=2');
    expect(html).toContain('Fetch /docs');
    expect(html).toContain('__ZENITH_I18N__');
  });

  it('rejects requests that are already aborted', async () => {
    const controller = new AbortController();
    const request = new Request('https://example.test/', { signal: controller.signal });
    controller.abort();
    await expect(createFetchHandler({ template: TEMPLATE })(request)).rejects.toMatchObject({
      name: 'AbortError',
    });
  });

  it('maps timeouts and ZEN-1801 errors to 503 and other failures to 500', async () => {
    const timedOut = await createFetchHandler({
      template: TEMPLATE,
      state: () => new Promise<Record<string, unknown>>(() => {}),
      timeout: 10,
    })(new Request('https://example.test/'));
    expect(timedOut.status).toBe(503);
    expect(await timedOut.text()).toBe('Render timeout');

    const zenReserved = await createFetchHandler({
      template: TEMPLATE,
      state: () => {
        throw new ZenithError({ code: 'ZEN-1801', category: 'SSR', message: 'forced timeout' });
      },
    })(new Request('https://example.test/'));
    expect(zenReserved.status).toBe(503);
    expect(await zenReserved.text()).toBe('Render timeout');

    const generic = await createFetchHandler({
      template: TEMPLATE,
      state: () => {
        throw new Error('generic failure');
      },
    })(new Request('https://example.test/'));
    expect(generic.status).toBe(500);
    expect(await generic.text()).toBe('Internal Server Error');
  });
});
