import type { Signal } from '@zenith/state';
import type { Cache } from '@zenith/cache';
import type { ResourceState, ResourceConfig, CrudResult } from './types';
/** Live private capabilities; never asserted to be a Resource instance. @internal */
export interface ResourceScope<T> {
  /** The `owner` property. */
  readonly owner: object;
  /** The `_signal` property. */
  _signal: Signal<ResourceState<T>>;
  /** The `_config` property. */
  _config: Required<ResourceConfig>;
  /** The `_dedupeCache` property. */
  _dedupeCache: Cache<Promise<CrudResult<unknown>>>;
  /** The `_refreshTimer` property. */
  _refreshTimer: ReturnType<typeof setInterval> | null;
  /** The `_mutationQueue` property. */
  _mutationQueue: Array<{ op: () => Promise<CrudResult<unknown>>; rollback?: () => void }>;
  /** The `_optimisticSnapshots` property. */
  _optimisticSnapshots: Map<number, T | null>;
  /** The `_optimisticVersion` property. */
  _optimisticVersion: number;
  /** The `_disposing` property. */
  _disposing: boolean;
  /** The `_domCleanups` property. */
  _domCleanups: Map<() => void, Set<symbol>>;
  /** The `_abortController` property. */
  _abortController: AbortController;
  /** The `_currentRequestController` property. */
  _currentRequestController: AbortController | null;
  /** The `_requestGeneration` property. */
  _requestGeneration: number;
  /** The `_lifecycleGeneration` property. */
  _lifecycleGeneration: number;
  /** The `_lastReadCacheKey` property. */
  _lastReadCacheKey: string | null;
  /** The `_destroyed` property. */
  _destroyed: boolean;
  /** The `_destroyStack` property. */
  _destroyStack: string | null;
  /** The `_processing` property. */
  _processing: boolean;
  /** Handles the `setData` operation. */
  setData(updater: (old: T | null) => T | null): void;
  /** Handles the `stopAutoRefresh` operation. */
  stopAutoRefresh(): void;
}
