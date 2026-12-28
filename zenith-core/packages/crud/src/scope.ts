import type { Signal, ReadonlySignal } from '@zenith/state';
import type { Resource } from '@zenith/resource';
import type { ActionFn } from '@zenith/actions';
import type { CrudEngineConfig } from './types';
/** Local runtime markers, not an assertion that a partial Signal/engine exists. @internal */
export interface CrudHost extends HTMLElement {
  /** The `__zenithDisposes` property. */
  __zenithDisposes?: (() => void)[];
  /** The `__zenithDelegationTeardown` property. */
  __zenithDelegationTeardown?: () => void;
}
/** Live capabilities forwarded by the single engine owner. @internal */
export interface CrudScope {
  /** The `config` property. */
  readonly config: CrudEngineConfig;
  /** The `host` property. */
  readonly host: CrudHost;
  /** The `resource` property. */
  readonly resource: Resource;
  /** The `searchQuery` property. */
  readonly searchQuery: Signal<string>;
  /** The `currentPage` property. */
  readonly currentPage: Signal<number>;
  /** The `pageSize` property. */
  readonly pageSize: Signal<number>;
  /** The `activeFilters` property. */
  readonly activeFilters: Signal<Record<string, string>>;
  /** The `sortBy` property. */
  readonly sortBy: Signal<string | null>;
  /** The `sortDir` property. */
  readonly sortDir: Signal<'asc' | 'desc'>;
  /** The `viewData` property. */
  viewData: ReadonlySignal<Record<string, unknown>[]>;
  /** The `totalItems` property. */
  totalItems: ReadonlySignal<number>;
  /** The `totalPages` property. */
  totalPages: ReadonlySignal<number>;
  /** The `startIdx` property. */
  startIdx: ReadonlySignal<number>;
  /** The `endIdx` property. */
  endIdx: ReadonlySignal<number>;
  /** The `currentViewPage` property. */
  currentViewPage: ReadonlySignal<number>;
  /** The `permissionDisposes` property. */
  permissionDisposes: (() => void)[];
  /** The `registeredActions` property. */
  registeredActions: string[];
  /** The `rendered` property. */
  rendered: boolean;
  /** Handles the `guardAction` operation. */
  guardAction(fn: ActionFn, permission?: string): ActionFn;
  /** Handles the `markComputedAsSignalLike` operation. */
  markComputedAsSignalLike<T>(value: ReadonlySignal<T>): void;
  /** Handles the `buildToolbar` operation. */
  buildToolbar(): string;
  /** Handles the `buildTable` operation. */
  buildTable(): string;
  /** Handles the `buildPagination` operation. */
  buildPagination(): string;
  /** Handles the `escapeHtml` operation. */
  escapeHtml(value: string): string;
  /** Handles the `escapeAttr` operation. */
  escapeAttr(value: string): string;
}
