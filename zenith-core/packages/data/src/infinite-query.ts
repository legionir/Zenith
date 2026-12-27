// packages/data/src/infinite-query.ts
//
// #55 — Declarative infinite query with options-object signature (`createInfiniteQuery({ key, fn, ... })`).

import { signal, type Signal } from '@zenith/state';

/** @public */
export interface InfiniteQueryOptions<TPage = unknown, TPageParam = number> {
  key: string;
  fn: (pageParam: TPageParam) => Promise<TPage>;
  initialPageParam?: TPageParam;
  getNextPageParam: (lastPage: TPage, allPages: TPage[]) => TPageParam | undefined | null;
}

/** @public */
export interface InfiniteQueryController<TPage = unknown> {
  pages: Signal<TPage[]>;
  loading: Signal<boolean>;
  error: Signal<Error | null>;
  hasNextPage: Signal<boolean>;
  fetchNextPage: () => Promise<TPage | undefined>;
  reset: () => void;
}

/** @public */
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
