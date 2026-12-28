import { createReferenceRegistry, type ReferenceRegistry } from '@zenith/shared';
import type { _RegistryOwner as RegistryOwner } from '@zenith/shared/internal';
import { logger } from '@zenith/logger';
import type { App, DirectiveDefinition, Plugin } from './types';

/**
 * Represents the `Registry` API type.
 *
 * @public
 */
export type Registry<T> = ReferenceRegistry<T>;
/**
 * Handles the `createRegistry` operation.
 *
 * @public
 */
export function createRegistry<T>(): Registry<T> {
  return createReferenceRegistry<T>({
    onObserverError: () => logger.warn('[Zenith] Registry observer failed.'),
  });
}

/**
 * App inventory for #118. Unknown values at extension boundaries require
 * narrowing instead of exposing `any`. Lower-layer legacy adapters are migrated
 * separately; these stores never fall back to another App or a global registry.
 * @public
 */
export interface AppRegistries {
  /** The `actions` property. */
  actions: Registry<Parameters<App['action']>[1]>;
  /** The `components` property. */
  components: Registry<HTMLTemplateElement>;
  /** The `auth` property. */
  auth: Registry<unknown>;
  /** The `permissions` property. */
  permissions: Registry<unknown>;
  /** The `resources` property. */
  resources: Registry<unknown>;
  /** The `stores` property. */
  stores: Registry<unknown>;
  /** The `serverComponents` property. */
  serverComponents: Registry<unknown>;
  /** The `directives` property. */
  directives: Registry<DirectiveDefinition>;
  /** The `plugins` property. */
  plugins: Registry<Plugin<unknown>>;
  /** The `devtools` property. */
  devtools: Registry<unknown>;
}

/**
 * Handles the `createAppRegistries` operation.
 *
 * @internal
 */
export function createAppRegistries(): AppRegistries & RegistryOwner['registries'] {
  return {
    actions: createRegistry<Parameters<App['action']>[1]>(),
    components: createRegistry<HTMLTemplateElement>(),
    auth: createRegistry<unknown>(),
    permissions: createRegistry(),
    resources: createRegistry(),
    stores: createRegistry(),
    serverComponents: createRegistry(),
    directives: createRegistry<DirectiveDefinition>(),
    plugins: createRegistry<Plugin<unknown>>(),
    devtools: createRegistry(),
  };
}
