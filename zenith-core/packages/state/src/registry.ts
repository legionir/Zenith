// Deprecated registry bridge. Its records belong to the selected EffectContext;
// native signal updates fan out to the scopes that explicitly registered them.
import { logger } from '@zenith/logger';
import { isDevtoolsEnabled } from './devtools';
import { untrack } from './signal';
import { _setLegacyRegistryHooks, notifySignalName } from './observer';
import { _getStateRuntime } from './runtime-state';
import {
  _getLegacyRegistryRuntime,
  _clearLegacyRegistry,
  type LegacyRegistryRuntime,
  type LegacyListener,
} from './registry-runtime';
import { _bindToEffectContext, _getMutableContext } from './context';
import type { InspectedSignal, SignalInfo, StateChange } from './registry-types';
export type { InspectedSignal, SignalInfo, StateChange } from './registry-types';

const MAX_TIMELINE_SIZE = 1000;
const CLEANUP_INTERVAL_MS = 60_000;

function cleanupDisposedSignals(registry: LegacyRegistryRuntime): void {
  for (const [id, info] of registry.idToInfo) {
    if (info.signalRef.deref() === undefined) registry.idToInfo.delete(id);
  }
}
function maybeCleanupDisposedSignals(registry: LegacyRegistryRuntime): void {
  if (registry.finalizer !== null) return;
  const now = Date.now();
  if (now - registry.lastCleanupTime > CLEANUP_INTERVAL_MS) {
    registry.lastCleanupTime = now;
    cleanupDisposedSignals(registry);
  }
}

/**
 * Handles the `_registerSignalInternal` operation.
 *
 * @internal Constructor hook, without a deprecation diagnostic or dependency tracking.
 */
export function _registerSignalInternal(sig: InspectedSignal, name?: string): number {
  if (!isDevtoolsEnabled()) return -1;
  const registry = _getLegacyRegistryRuntime();
  if (registry.closed) return -1;
  maybeCleanupDisposedSignals(registry);
  const existing = registry.signalToId.get(sig);
  if (existing !== undefined) {
    const info = registry.idToInfo.get(existing);
    if (info && name !== undefined) info.name = name;
    return existing;
  }
  const runtime = _getStateRuntime();
  // Subclasses/proxies may reenter registration, reset or close the host scope.
  if (runtime.pendingRegistrations.has(sig)) return -1;
  const generation = registry.generation;
  runtime.pendingRegistrations.add(sig);
  try {
    const { value, subscriberCount } = untrack(() => ({
      value: sig.peek(),
      subscriberCount: sig.subscriberCount,
    }));
    if (registry.closed || registry.generation !== generation || !isDevtoolsEnabled()) return -1;
    const id = runtime.nextLegacySignalId++;
    const info: SignalInfo = {
      id,
      name,
      value,
      subscriberCount,
      createdAt: Date.now(),
      signalRef: new WeakRef(sig),
    };
    registry.signalToId.set(sig, id);
    registry.idToInfo.set(id, info);
    let owners = runtime.registryOwners.get(sig);
    if (!owners) {
      owners = new Set();
      runtime.registryOwners.set(sig, owners);
    }
    owners.add(registry);
    registry.finalizer?.register(sig, id);
    return id;
  } finally {
    runtime.pendingRegistrations.delete(sig);
  }
}

function recordInRegistry(
  registry: LegacyRegistryRuntime,
  sig: InspectedSignal,
  oldValue: unknown,
  newValue: unknown,
): void {
  if (registry.closed) return;
  const id = registry.signalToId.get(sig);
  if (id === undefined) return;
  const info = registry.idToInfo.get(id);
  if (!info) return;
  const generation = registry.generation;
  const subscriberCount = untrack(() => sig.subscriberCount);
  if (registry.closed || generation !== registry.generation || !isDevtoolsEnabled()) return;
  const change: StateChange = {
    signalId: id,
    signalName: info.name,
    oldValue,
    newValue,
    timestamp: Date.now(),
  };
  registry.timeline.push(change);
  if (registry.timeline.length > MAX_TIMELINE_SIZE) registry.timeline.shift();
  info.value = newValue;
  info.subscriberCount = subscriberCount;
  // A listener added during dispatch starts next time. Removal/reset takes
  // effect immediately, without skipping an unrelated listener by array splice.
  for (const listener of Array.from(registry.listeners)) {
    if (registry.closed || generation !== registry.generation) break;
    const callback = listener.callback;
    if (!callback) continue;
    try {
      callback(change);
    } catch (error) {
      logger.error(
        `[Zenith DevTools] Error in state change listener: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }
}

/**
 * Handles the `_recordStateChangeInternal` operation.
 *
 * @internal Native notification follows real Signal identity, not the writer's context.
 */
export function _recordStateChangeInternal(
  sig: InspectedSignal,
  oldValue: unknown,
  newValue: unknown,
): void {
  if (!isDevtoolsEnabled()) return;
  const owners = _getStateRuntime().registryOwners.get(sig);
  if (!owners) return;
  const scopes = Array.from(owners, (registry) => ({ registry, generation: registry.generation }));
  for (const { registry, generation } of scopes) {
    if (registry.closed || registry.generation !== generation) continue;
    maybeCleanupDisposedSignals(registry);
    recordInRegistry(registry, sig, oldValue, newValue);
  }
}

/**
 * Handles the `_getAllSignalsInternal` operation.
 *
 * @internal
 */
export function _getAllSignalsInternal(): SignalInfo[] {
  if (!isDevtoolsEnabled()) return [];
  const registry = _getLegacyRegistryRuntime();
  cleanupDisposedSignals(registry);
  return Array.from(registry.idToInfo.values());
}

/**
 * Handles the `_getSignalInfoInternal` operation.
 *
 * @internal
 */
export function _getSignalInfoInternal(id: number): SignalInfo | undefined {
  return isDevtoolsEnabled() ? _getLegacyRegistryRuntime().idToInfo.get(id) : undefined;
}

/**
 * Handles the `_getStateTimelineInternal` operation.
 *
 * @internal
 */
export function _getStateTimelineInternal(limit: number = 100): StateChange[] {
  return isDevtoolsEnabled() ? _getLegacyRegistryRuntime().timeline.slice(-limit) : [];
}

/**
 * Handles the `_onStateChangeInternal` operation.
 *
 * @internal
 */
export function _onStateChangeInternal(callback: (change: StateChange) => void): () => void {
  if (!isDevtoolsEnabled()) return () => {};
  const registry = _getLegacyRegistryRuntime();
  if (registry.closed) return () => {};
  const generation = registry.generation;
  const listener: LegacyListener = {
    callback: _bindToEffectContext(_getMutableContext(), (change: StateChange) =>
      untrack(() => callback(change)),
    ),
  };
  if (registry.closed || registry.generation !== generation) {
    listener.callback = null;
    return () => {};
  }
  registry.listeners.add(listener);
  return () => {
    listener.callback = null;
    registry.listeners.delete(listener);
  };
}

/**
 * Handles the `_nameSignalInternal` operation.
 *
 * @internal
 */
export function _nameSignalInternal(sig: InspectedSignal, name: string): void {
  notifySignalName(sig, name);
  if (isDevtoolsEnabled()) _registerSignalInternal(sig, name);
}

/**
 * Handles the `_clearRegistryInternal` operation.
 *
 * @internal
 */
export function _clearRegistryInternal(): void {
  _clearLegacyRegistry(_getLegacyRegistryRuntime());
}

const _legacyHooksInstalled = _setLegacyRegistryHooks(
  _registerSignalInternal,
  _recordStateChangeInternal,
);
void _legacyHooksInstalled;
