import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  addErrorInterceptor,
  addRequestInterceptor,
  addResponseInterceptor,
  cancelAllRequests,
  cancelRequest,
  clearCache,
  clearHttpCache,
  http,
  mockHttp,
  request,
  type HttpError,
} from '../src';
import {
  errorInterceptors,
  pendingRequests,
  requestInterceptors,
  responseInterceptors,
} from '../src/http-state';

const originalFetch = globalThis.fetch;

beforeEach(() => {
  clearHttpCache();
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  cancelAllRequests();
  clearHttpCache();
  requestInterceptors.length = 0;
  responseInterceptors.length = 0;
  errorInterceptors.length = 0;
  vi.restoreAllMocks();
});

function abortableFetch(): ReturnType<typeof vi.fn> {
  return vi.fn(
    (_input: RequestInfo | URL, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        const signal = init?.signal;
        if (signal?.aborted) {
          reject(Object.assign(new Error('aborted'), { name: 'AbortError' }));
          return;
        }
        signal?.addEventListener(
          'abort',
          () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })),
          { once: true },
        );
      }),
  );
}

describe('@zenith/http request helpers, interceptors and cache', () => {
  it('builds get/post/put/patch/delete requests for both option forms', async () => {
    const calls: Array<{
      url: string;
      method: string | undefined;
      body: unknown;
      headers: Record<string, string>;
    }> = [];
    const cleanupMock = mockHttp(async (url, init) => {
      calls.push({
        url,
        method: init.method as string | undefined,
        body: init.body,
        headers: (init.headers ?? {}) as Record<string, string>,
      });
      return { status: 200, data: { ok: true } };
    });
    try {
      await http.get('https://api.example/items');
      await http.post('https://api.example/items', { data: { name: 'a' } });
      await http.post('https://api.example/items', { plain: true });
      await http.post('https://api.example/items', { a: 1 }, { headers: { 'X-Legacy': '1' } });
      await http.post('https://api.example/items');
      await http.put('https://api.example/items', { data: { n: 2 } });
      await http.put('https://api.example/items', 5);
      await http.patch('https://api.example/items', { data: { n: 3 } });
      await http.patch('https://api.example/items', null);
      await http.delete('https://api.example/items');

      expect(calls.map((c) => c.method)).toEqual([
        'GET',
        'POST',
        'POST',
        'POST',
        'POST',
        'PUT',
        'PUT',
        'PATCH',
        'PATCH',
        'DELETE',
      ]);
      expect(calls[1]!.body).toBe(JSON.stringify({ name: 'a' }));
      expect(calls[2]!.body).toBe(JSON.stringify({ plain: true }));
      expect(calls[3]!.body).toBe(JSON.stringify({ a: 1 }));
      expect(calls[3]!.headers['X-Legacy']).toBe('1');
      expect(calls[4]!.body).toBeUndefined();
      expect(calls[5]!.body).toBe(JSON.stringify({ n: 2 }));
      expect(calls[6]!.body).toBe('5');
      expect(calls[7]!.body).toBe(JSON.stringify({ n: 3 }));
      expect(calls[8]!.body).toBe('null');
    } finally {
      cleanupMock();
    }
  });

  it('runs and removes request, response and error interceptors', async () => {
    const seen: Array<Record<string, unknown>> = [];
    const removeRequest = addRequestInterceptor(async (config) => {
      seen.push({ stage: 'request' });
      return {
        ...config,
        headers: { ...(config.headers as Record<string, string>), 'X-Added': 'yes' },
      };
    });
    const removeResponse = addResponseInterceptor(async (response) => ({
      ...response,
      data: { wrapped: response.data },
    }));
    const errors: HttpError[] = [];
    const removeError = addErrorInterceptor((err) => {
      errors.push(err);
    });

    let capturedHeaders: Record<string, string> = {};
    let cleanupMock = mockHttp(async (_url, init) => {
      capturedHeaders = (init.headers ?? {}) as Record<string, string>;
      return { data: { original: true } };
    });
    try {
      const ok = await request<{ wrapped: { original: boolean } }>('https://api.example/intercept');
      expect(seen.length).toBe(1);
      expect(capturedHeaders['X-Added']).toBe('yes');
      expect(ok.data).toEqual({ wrapped: { original: true } });
    } finally {
      cleanupMock();
    }

    cleanupMock = mockHttp(
      async () =>
        new Response(JSON.stringify({ reason: 'bad' }), {
          status: 502,
          statusText: 'Bad Gateway',
          headers: { 'Content-Type': 'application/json' },
        }),
    );
    try {
      await expect(
        request('https://api.example/fail', { retry: { maxAttempts: 0 } }),
      ).rejects.toMatchObject({
        message: 'HTTP 502: Bad Gateway',
        status: 502,
        statusText: 'Bad Gateway',
        data: { reason: 'bad' },
      });
      expect(errors.length).toBe(1);
      expect(errors[0]!.status).toBe(502);
    } finally {
      cleanupMock();
    }

    // Error body that is not JSON leaves error.data undefined.
    const removeError2 = addErrorInterceptor(() => {});
    cleanupMock = mockHttp(
      async () => new Response('not-json', { status: 500, statusText: 'Oops' }),
    );
    try {
      await expect(
        request('https://api.example/fail2', { retry: { maxAttempts: 0 } }),
      ).rejects.toMatchObject({ status: 500 });
    } finally {
      cleanupMock();
      removeError2();
    }

    removeRequest();
    removeRequest(); // idempotent removal path (index -1)
    removeResponse();
    removeResponse();
    removeError();
    removeError();
  });

  it('clears cache globally and by legacy __tag keys, and supports clearCache alias', async () => {
    let count = 0;
    const cleanupMock = mockHttp(async () => {
      count += 1;
      return { data: { count } };
    });
    try {
      const first = await request('https://api.example/tag-a', {
        cache: { enabled: true, key: '__tag:legacy', ttl: 60000 },
      });
      const second = await request('https://api.example/tag-a', {
        cache: { enabled: true, key: '__tag:legacy', ttl: 60000 },
      });
      expect(first.data).toEqual({ count: 1 });
      expect(second.data).toEqual({ count: 1 });
      expect(second.statusText).toBe('OK (from cache)');

      clearHttpCache(['legacy']);
      const afterTag = await request('https://api.example/tag-a', {
        cache: { enabled: true, key: '__tag:legacy', ttl: 60000 },
      });
      expect(afterTag.data).toEqual({ count: 2 });

      clearHttpCache();
      const afterClear = await request('https://api.example/tag-a', {
        cache: { enabled: true, key: '__tag:legacy', ttl: 60000 },
      });
      expect(afterClear.data).toEqual({ count: 3 });

      clearCache(['legacy']);
      clearCache();
    } finally {
      cleanupMock();
    }
  });

  it('mockHttp supports plain objects, Responses and idempotent cleanup', async () => {
    const cleanup = mockHttp(async (url) => {
      if (url.endsWith('/response')) {
        return new Response(JSON.stringify({ direct: true }), {
          status: 202,
          statusText: 'Accepted',
          headers: { 'X-Mock': 'yes' },
        });
      }
      if (url.endsWith('/null')) return null as unknown as { data?: unknown };
      return { headers: { 'X-Mock': 'plain' }, data: { plain: true } };
    });
    const plain = await request('https://api.example/plain');
    expect(plain.data).toEqual({ plain: true });
    expect(plain.status).toBe(200);
    const direct = await request('https://api.example/response');
    expect(direct.status).toBe(202);
    expect(direct.headers.get('X-Mock')).toBe('yes');
    expect(direct.data).toEqual({ direct: true });
    const nullBody = await request('https://api.example/null');
    expect(nullBody.data).toEqual({});
    cleanup();
    cleanup();
  });

  it('reports upload and download progress for streams and non-stream fallback', async () => {
    const uploadEvents: Array<{ loaded: number; total: number; percent: number }> = [];
    const downloadEvents: Array<{ loaded: number; total: number; percent: number }> = [];
    let cleanupMock = mockHttp(async () => ({
      data: { received: true },
      headers: { 'Content-Length': String(JSON.stringify({ received: true }).length) },
    }));
    try {
      await request('https://api.example/upload', {
        method: 'POST',
        body: 'abcdef',
        onUploadProgress: (e) => uploadEvents.push(e),
      });
      expect(uploadEvents).toEqual([
        { loaded: 3, total: 6, percent: 50 },
        { loaded: 6, total: 6, percent: 100 },
      ]);

      await request('https://api.example/upload-bin', {
        method: 'POST',
        body: new Uint8Array([1, 2, 3]),
        onUploadProgress: (e) => uploadEvents.push(e),
      });
      expect(uploadEvents.slice(-2)).toEqual([
        { loaded: 1, total: 3, percent: 33 },
        { loaded: 3, total: 3, percent: 100 },
      ]);

      await request('https://api.example/upload-form', {
        method: 'POST',
        body: new URLSearchParams({ a: 'b' }),
        onUploadProgress: (e) => uploadEvents.push(e),
      });
      expect(uploadEvents.slice(-2)).toEqual([
        { loaded: 50, total: 100, percent: 50 },
        { loaded: 100, total: 100, percent: 100 },
      ]);

      await request('https://api.example/download', {
        onDownloadProgress: (e) => downloadEvents.push(e),
      });
      expect(downloadEvents.length).toBeGreaterThan(0);
      expect(downloadEvents[downloadEvents.length - 1]!.percent).toBe(100);
    } finally {
      cleanupMock();
    }

    // Empty streaming response covers the loaded === 0 progress path.
    cleanupMock = mockHttp(
      async () => new Response('', { status: 200, headers: { 'Content-Length': '0' } }),
    );
    try {
      const emptyEvents: Array<{ loaded: number; total: number; percent: number }> = [];
      const empty = await request('https://api.example/empty', {
        onDownloadProgress: (e) => emptyEvents.push(e),
      });
      expect(empty.data).toBeNull();
      expect(emptyEvents).toEqual([{ loaded: 0, total: 0, percent: 100 }]);
    } finally {
      cleanupMock();
    }

    // Non-stream response (body: null) uses the JSON-size fallback for progress.
    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers(),
      body: null,
      json: async () => ({ fallback: true }),
    })) as unknown as typeof fetch;
    const fallbackEvents: Array<{ loaded: number; total: number; percent: number }> = [];
    const fallback = await request('https://api.example/no-stream', {
      onDownloadProgress: (e) => fallbackEvents.push(e),
    });
    expect(fallback.data).toEqual({ fallback: true });
    expect(fallbackEvents[0]!.percent).toBe(100);
    expect(fallbackEvents[0]!.loaded).toBe(JSON.stringify({ fallback: true }).length);
  });

  it('aborts on pre-aborted signals, caller abort, timeout and cancel helpers', async () => {
    const pre = new AbortController();
    pre.abort();
    await expect(request('https://api.example/pre', { signal: pre.signal })).rejects.toMatchObject({
      code: 'ZEN-1600',
    });

    const fetchMock = abortableFetch();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    const caller = new AbortController();
    const callerRequest = request('https://api.example/caller', { signal: caller.signal });
    caller.abort();
    await expect(callerRequest).rejects.toMatchObject({ code: 'ZEN-1600' });

    await expect(
      request('https://api.example/timeout', { zenith: { timeout: 5 } }),
    ).rejects.toMatchObject({ code: 'ZEN-1600' });

    const p1 = request('https://api.example/cancel-1');
    const p2 = request('https://api.example/cancel-2');
    expect(pendingRequests.size).toBeGreaterThanOrEqual(2);
    const keys = [...pendingRequests.keys()];
    cancelRequest('missing-key');
    cancelRequest(keys[0]!);
    await expect(p1).rejects.toMatchObject({ code: 'ZEN-1600' });
    cancelAllRequests();
    await expect(p2).rejects.toMatchObject({ code: 'ZEN-1600' });
    expect(pendingRequests.size).toBe(0);
  });

  it('http.resource loads data and captures errors on refetch', async () => {
    let cleanupMock = mockHttp(async (url) => ({ data: { url } }));
    try {
      const resource = http.resource<{ url: string }>('https://api.example/resource');
      await resource.refetch();
      expect(resource.data.get()).toEqual({ url: 'https://api.example/resource' });
      expect(resource.loading.get()).toBe(false);
      expect(resource.error.get()).toBeNull();
    } finally {
      cleanupMock();
    }

    cleanupMock = mockHttp(async () => {
      throw new Error('resource failed');
    });
    try {
      const failing = http.resource('https://api.example/resource-fail');
      await failing.refetch();
      expect(failing.data.get()).toBeNull();
      expect(failing.loading.get()).toBe(false);
      expect((failing.error.get() as Error).message).toBe('resource failed');
    } finally {
      cleanupMock();
    }
  });
});
