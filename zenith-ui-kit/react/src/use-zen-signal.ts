import { useSyncExternalStore } from 'react';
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
 */
export function useZenSignal<T>(source: ReadableSignal<T>): T {
  return useSyncExternalStore(
    (onStoreChange) => {
      const unsubscribe = source.subscribe(() => onStoreChange());
      return () => {
        unsubscribe();
      };
    },
    () => source.get(),
    () => source.get(),
  );
}
