// @vitest-environment jsdom
/* global document */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { resetDeprecationWarnings } from '../../packages/errors/src';
import { createMutation, createInfiniteQuery } from '../../packages/data/src';
import { createSuspenseContext, trackPromise, withTimeout } from '../../packages/suspense/src';
import { animate, animateEnter, animateLeave } from '../../packages/transition/src';

describe('options-object signatures for >2 param functions (#55)', () => {
  beforeEach(() => {
    resetDeprecationWarnings();
    vi.restoreAllMocks();
  });

  it('createMutation supports { fn, ...options } as the only signature', async () => {
    const onSuccess = vi.fn();
    const mutation = createMutation({
      fn: async (x) => x * 2,
      onSuccess,
    });
    const res = await mutation.mutate(21);
    expect(res).toBe(42);
    expect(mutation.data.get()).toBe(42);
    expect(onSuccess).toHaveBeenCalledWith(42, 21);

    const onError = vi.fn();
    const failing = createMutation({
      fn: async () => {
        throw new Error('boom');
      },
      onError,
    });
    await expect(failing.mutate(1)).rejects.toThrow('boom');
    expect(failing.error.get()?.message).toBe('boom');
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it('createInfiniteQuery supports { key, fn, ...options } as the only signature', async () => {
    const query = createInfiniteQuery({
      key: 'posts',
      initialPageParam: 1,
      fn: async (page) => ({ items: [page * 10], nextPage: page < 2 ? page + 1 : null }),
      getNextPageParam: (lastPage) => lastPage.nextPage,
    });

    await query.fetchNextPage();
    expect(query.pages.get()).toHaveLength(1);
    expect(query.hasNextPage.get()).toBe(true);

    await query.fetchNextPage();
    expect(query.pages.get()).toHaveLength(2);
    expect(query.hasNextPage.get()).toBe(false);

    query.reset();
    expect(query.pages.get()).toEqual([]);
    expect(query.hasNextPage.get()).toBe(true);
  });

  it('trackPromise and withTimeout accept options objects as the only signature', async () => {
    const ctx = createSuspenseContext({ timeoutMs: 0 });
    const result = await trackPromise(Promise.resolve('done'), {
      suspense: ctx,
      key: 'load-1',
      timeout: 500,
    });
    expect(result).toBe('done');
    expect(ctx.signal.get().loading).toBe(false);

    await expect(
      withTimeout(new Promise((r) => setTimeout(r, 100)), {
        ms: 10,
        message: 'Custom timeout message',
      }),
    ).rejects.toThrow('Custom timeout message');

    await expect(
      trackPromise(Promise.reject(new Error('track-fail')), { suspense: ctx, key: 'fail-1' }),
    ).rejects.toThrow('track-fail');
    await expect(withTimeout(Promise.resolve('ok'), { ms: 100, message: 'unused' })).resolves.toBe(
      'ok',
    );
  });

  it('animate, animateEnter, and animateLeave accept options objects as the only signature', async () => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    const onFinish = vi.fn();

    await animate(el, {
      keyframes: [{ opacity: 0 }, { opacity: 1 }],
      duration: 50,
      easing: 'ease-out',
      onFinish,
    });
    expect(onFinish).toHaveBeenCalledTimes(1);

    const enterRun = animateEnter(el, { name: 'fade', duration: 10 });
    enterRun.cancel();
    const leaveRun = animateLeave(el, { name: 'fade', duration: 10 });
    leaveRun.cancel();

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const enterAgain = animateEnter(el, { name: 'fade', duration: 10 });
    const leaveAgain = animateLeave(el, { name: 'fade', duration: 10 });
    enterAgain.cancel();
    leaveAgain.cancel();
    await Promise.all([enterAgain.finished, leaveAgain.finished]);
    expect(warnSpy).not.toHaveBeenCalled();

    el.remove();
  });
});
