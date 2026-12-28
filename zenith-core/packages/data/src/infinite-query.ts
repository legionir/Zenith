// packages/data/src/infinite-query.ts
//
// #55 — Declarative infinite query with options-object signature (`createInfiniteQuery({ key, fn, ... })`).

import { signal, type Signal } from '@zenith/state';

/**
 * Represents the `InfiniteQueryOptions` API type.
 *
 * @public
 */
export interface InfiniteQueryOptions<TPage = unknown, TPageParam = number> {
  /** The `key` property. */
  key: string;
  /** The `fn` property. */
  fn: (pageParam: TPageParam) => Promise<TPage>;
  /** The `initialPageParam` property. */
  initialPageParam?: TPageParam;
  /** The `getNextPageParam` property. */
  getNextPageParam: (lastPage: TPage, allPages: TPage[]) => TPageParam | undefined | null;
}

/**
 * Represents the `InfiniteQueryController` API type.
 *
 * @public
 */
export interface InfiniteQueryController<TPage = unknown> {
  /** The `pages` property. */
  pages: Signal<TPage[]>;
  /** The `loading` property. */
  loading: Signal<boolean>;
  /** The `error` property. */
  error: Signal<Error | null>;
  /** The `hasNextPage` property. */
  hasNextPage: Signal<boolean>;
  /** The `fetchNextPage` property. */
  fetchNextPage: () => Promise<TPage | undefined>;
  /** The `reset` property. */
  reset: () => void;
}

/**
 * Handles the `createInfiniteQuery` operation.
 *
 * @public
 */
export function createInfiniteQuery<TPage = unknown, TPageParam = number>(
  resolved: InfiniteQueryOptions<TPage, TPageParam>,
): InfiniteQueryController<TPage> {
  const pages = signal<TPage[]>([]);
  const loading = signal<boolean>(false);
  const error = signal<Error | null>(null);
  const hasNextPage = signal<boolean>(true);
  let nextParam: TPageParam | undefined | null =
    resolved.initialPageParam !== undefined
      ? resolved.initialPageParam
      : (0 as unknown as TPageParam);

  async function fetchNextPage(): Promise<TPage | undefined> {
    if (!hasNextPage.get() || nextParam === undefined || nextParam === null) {
      return undefined;
    }
    loading.set(true);
    error.set(null);
    try {
      const page = await resolved.fn(nextParam);
      const updatedPages = [...pages.get(), page];
      pages.set(updatedPages);
      nextParam = resolved.getNextPageParam(page, updatedPages);
      hasNextPage.set(nextParam !== undefined && nextParam !== null);
      return page;
    } catch (err) {
      error.set(err instanceof Error ? err : new Error(String(err)));
      throw err;
    } finally {
      loading.set(false);
    }
  }

  function reset(): void {
    pages.set([]);
    loading.set(false);
    error.set(null);
    hasNextPage.set(true);
    nextParam =
      resolved.initialPageParam !== undefined
        ? resolved.initialPageParam
        : (0 as unknown as TPageParam);
  }

  return { pages, loading, error, hasNextPage, fetchNextPage, reset };
}
