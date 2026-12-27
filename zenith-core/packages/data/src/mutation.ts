// packages/data/src/mutation.ts
//
// #55 — Declarative reactive mutation with options-object signature (`createMutation({ fn, ...options })`).

import { signal, type Signal } from '@zenith/state';

/** @public */
export interface MutationOptions<TData = unknown, TVariables = void, TError = Error> {
  fn: (variables: TVariables) => Promise<TData>;
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
  onError?: (error: TError, variables: TVariables) => void | Promise<void>;
  onSettled?: (
    data: TData | undefined,
    error: TError | null,
    variables: TVariables,
  ) => void | Promise<void>;
}

/** @public */
export interface MutationController<TData = unknown, TVariables = void, TError = Error> {
  data: Signal<TData | undefined>;
  error: Signal<TError | null>;
  loading: Signal<boolean>;
  mutate: (variables: TVariables) => Promise<TData>;
  reset: () => void;
}

/** @public */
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
