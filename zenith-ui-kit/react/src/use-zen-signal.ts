import { useCallback, useSyncExternalStore } from 'react';
import type { ZenReadonlySignal } from '@zenith/ui-elements/core/zen-signals';

type ReadableSignal<T> =
  | ZenReadonlySignal<T>
  | {
      get(): T;
      subscribe(listener: (value: T) => void): () => void;
    };

/**
 * Subscribe a React component to any Zenith signal (zenSignal / zenComputed)
 * through useSyncExternalStore.
 *
 * The subscribe/getSnapshot callbacks are memoised per source, so renders do
 * not tear down and re-create the underlying subscription.
 */
export function useZenSignal<T>(source: ReadableSignal<T>): T {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const unsubscribe = source.subscribe(() => onStoreChange());
      return () => {
        unsubscribe();
      };
    },
    [source]
  );

  const getSnapshot = useCallback(() => source.get(), [source]);
  const getServerSnapshot = useCallback(() => source.get(), [source]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
