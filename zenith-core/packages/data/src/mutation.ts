// packages/data/src/mutation.ts
//
// #55 — Declarative reactive mutation with options-object signature (`createMutation({ fn, ...options })`).

import { signal, type Signal } from '@zenith/state';

/**
 * Represents the `MutationOptions` API type.
 *
 * @public
 */
export interface MutationOptions<TData = unknown, TVariables = void, TError = Error> {
  /** The `fn` property. */
  fn: (variables: TVariables) => Promise<TData>;
  /** The `onSuccess` property. */
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
  /** The `onError` property. */
  onError?: (error: TError, variables: TVariables) => void | Promise<void>;
  /** The `onSettled` property. */
  onSettled?: (
    data: TData | undefined,
    error: TError | null,
    variables: TVariables,
  ) => void | Promise<void>;
}

/**
 * Represents the `MutationController` API type.
 *
 * @public
 */
export interface MutationController<TData = unknown, TVariables = void, TError = Error> {
  /** The `data` property. */
  data: Signal<TData | undefined>;
  /** The `error` property. */
  error: Signal<TError | null>;
  /** The `loading` property. */
  loading: Signal<boolean>;
  /** The `mutate` property. */
  mutate: (variables: TVariables) => Promise<TData>;
  /** The `reset` property. */
  reset: () => void;
}

/**
 * Handles the `createMutation` operation.
 *
 * @public
 */
export function createMutation<TData = unknown, TVariables = void, TError = Error>(
  resolved: MutationOptions<TData, TVariables, TError>,
): MutationController<TData, TVariables, TError> {
  const data = signal<TData | undefined>(undefined);
  const error = signal<TError | null>(null);
  const loading = signal<boolean>(false);

  async function mutate(variables: TVariables): Promise<TData> {
    loading.set(true);
    error.set(null);
    let resultData: TData | undefined;
    let resultError: TError | null = null;
    try {
      resultData = await resolved.fn(variables);
      data.set(resultData);
      await resolved.onSuccess?.(resultData, variables);
      return resultData;
    } catch (err) {
      resultError = err as TError;
      error.set(resultError);
      await resolved.onError?.(resultError, variables);
      throw err;
    } finally {
      loading.set(false);
      await resolved.onSettled?.(resultData, resultError, variables);
    }
  }

  function reset(): void {
    data.set(undefined);
    error.set(null);
    loading.set(false);
  }

  return { data, error, loading, mutate, reset };
}
