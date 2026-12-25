import { getCurrentScope, onScopeDispose, shallowRef, type Ref } from 'vue';
import type { ZenReadonlySignal } from '@zenith/ui-elements/core/zen-signals';

type ReadableSignal<T> =
  | ZenReadonlySignal<T>
  | {
      get(): T;
      subscribe(listener: (value: T) => void): () => void;
    };

/**
 * Subscribe a Vue component to any Zenith signal (zenSignal / zenComputed)
 * and return a reactive Ref that updates on every change.
 */
export function useZenSignal<T>(source: ReadableSignal<T>): Ref<T> {
  const value: Ref<T> = shallowRef<T>(source.get());
  const unsubscribe = source.subscribe((next) => {
    value.value = next;
  });
  if (getCurrentScope()) {
    onScopeDispose(() => unsubscribe());
  }
  return value;
}
