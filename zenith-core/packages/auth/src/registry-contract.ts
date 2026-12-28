import type { Cleanup } from '@zenith/shared';

/** Structural App store; does not introduce an L2 -\> runtime-core dependency. @public */
export interface AuthRegistryStore {
  /** Handles the `register` operation. */
  register(name: string, value: unknown): Cleanup;
  /** Handles the `get` operation. */
  get(name: string): unknown;
  /** Handles the `has` operation. */
  has(name: string): boolean;
  /** Handles the `list` operation. */
  list(): string[];
  /** Handles the `unregister` operation. */
  unregister(name: string): boolean;
  /** Optional change observation; supplied by runtime-core App inventories. */
  subscribe?(listener: (name: string | null) => void): Cleanup;
}
