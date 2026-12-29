import { expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

for (const firstFormat of ['esm', 'require']) {
  it(`shares real observer/priority/registry channels when ${firstFormat} is loaded first`, () => {
    const directory = join(process.cwd(), 'packages/state/dist');
    const esm = pathToFileURL(join(directory, 'index.js')).href;
    const internalEsm = pathToFileURL(join(directory, 'internal.js')).href;
    const internalCjs = join(directory, 'internal.js');
    const result = spawnSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        `
      import assert from 'node:assert/strict';
      import { createRequire } from 'node:module';
      const require = createRequire(import.meta.url);
      globalThis.__ZENITH_DEVTOOLS__ = true;
      const loadEsm = () => import(${JSON.stringify(esm)});
      const loadCjs = () => require(${JSON.stringify(join(directory, 'index.js'))});
      const first = ${firstFormat === 'esm' ? 'await loadEsm()' : 'loadCjs()'};
      // #56: the effect-context host hooks live in the internal entry now.
      const firstInternal = ${firstFormat === 'esm' ? `await import(${JSON.stringify(internalEsm)})` : `require(${JSON.stringify(internalCjs)})`};
      const secondInternal = ${firstFormat === 'esm' ? `require(${JSON.stringify(internalCjs)})` : `await import(${JSON.stringify(internalEsm)})`};
      firstInternal._clearRegistryInternal();
      const created = [], changed = [], named = [], disposed = [];
      const observer = {
        onCreate: signal => created.push(signal),
        onChange: (signal, oldValue, newValue) => changed.push({ signal, oldValue, newValue }),
        onName: (signal, name) => named.push({ signal, name }),
        onDispose: signal => disposed.push(signal),
      };
      const detach = first.setSignalObserver(observer);
      const early = first.signal(1), earlyId = firstInternal._registerSignalInternal(early, 'early');
      const second = ${firstFormat === 'esm' ? 'loadCjs()' : 'await loadEsm()'};
      assert.equal(second.getSignalObserver(), observer);
      assert.equal(secondInternal._getSignalInfoInternal(earlyId).signalRef.deref(), early);
      const later = second.signal(2), laterId = secondInternal._registerSignalInternal(later, 'later');
      assert.notEqual(laterId, earlyId); assert.equal(firstInternal._getSignalInfoInternal(laterId).signalRef.deref(), later);
      assert.deepEqual(created, [early, later]);
      assert.equal(first.isReadable(later), true); assert.equal(second.isReadable(early), true);
      const events = [];
      const stopEvents = firstInternal._onStateChangeInternal(change => events.push(change));
      later.set(3); assert.equal(changed.length, 1); assert.equal(changed[0].signal, later);
      assert.equal(events.length, 1); assert.equal(events[0].signalId, laterId);
      assert.equal(secondInternal._getStateTimelineInternal().length, 1);
      secondInternal._nameSignalInternal(early, 'renamed'); assert.equal(firstInternal._getSignalInfoInternal(earlyId).name, 'renamed');
      assert.equal(named.at(-1).signal, early);
      later.dispose(); assert.equal(disposed.at(-1), later);
      stopEvents(); detach(); assert.equal(second.getSignalObserver(), null);

      const same = {}, middle = {};
      const a = first.setSignalObserver(same), b = second.setSignalObserver(middle), c = first.setSignalObserver(same);
      a(); c(); assert.equal(second.getSignalObserver(), middle); b(); assert.equal(first.getSignalObserver(), null);
      const failures = [], handler = error => failures.push(error);
      const oldError = first.onEffectError(handler), newError = second.onEffectError(handler);
      oldError(); const failure = new Error('cross format handler');
      first.effect(() => { throw failure; }); assert.deepEqual(failures, [failure]); newError();

      const context = { owner: null, activeEffect: null, activeCleanupRegistration: null };
      firstInternal._setEffectContextStore(() => context);
      const previous = first.setCurrentPriority('urgent'); assert.equal(second.getCurrentPriority(), first.Priority.urgent);
      let subscriber, reads = 0;
      const stop = second.effect(() => { subscriber = context.activeEffect; early.get(); reads++; });
      assert.equal(firstInternal._getEffectPriority(subscriber), first.Priority.urgent);
      assert.equal(secondInternal._getEffectPriority(subscriber), first.Priority.urgent);
      const { flushSync, pendingEffectsByPriority } = await import('@zenith/scheduler');
      early.set(4); assert.equal(pendingEffectsByPriority('urgent'), 1); flushSync(); assert.equal(reads, 2);
      stop(); assert.equal(firstInternal._getEffectPriority(subscriber), first.Priority.normal);
      assert.equal(early.subscriberCount, 0); first.setCurrentPriority(previous); firstInternal._setEffectContextStore(null);

      firstInternal._clearRegistryInternal(); assert.deepEqual(secondInternal._getAllSignalsInternal(), []);
      early.set(5); assert.deepEqual(secondInternal._getStateTimelineInternal(), []);
      const newId = secondInternal._registerSignalInternal(early); assert.ok(newId > laterId);
      early.set(6); assert.equal(firstInternal._getStateTimelineInternal().length, 1);
      assert.equal(firstInternal._getStateTimelineInternal()[0].signalId, newId);
      const { installDevtoolsCore, getAllSignals, hook } = await import('@zenith/devtools-core');
      const coreA = installDevtoolsCore({ enabled: true }), coreB = installDevtoolsCore({ enabled: true });
      coreA.dispose(); assert.equal(globalThis.__ZENITH_DEVTOOLS_HOOK__, hook);
      const modern = second.signal('modern'); assert.ok(getAllSignals().some(info => info.signalRef.deref() === modern));
      coreB.dispose(); assert.equal(first.getSignalObserver(), null);
      modern.dispose(); early.dispose(); firstInternal._clearRegistryInternal();
      // Real shared data channels, not a claim that the two constructors or
      // nominal declaration graphs have become the same JavaScript value.
    `,
      ],
      { cwd: process.cwd(), encoding: 'utf8', timeout: 15_000 },
    );
    // No dist/condition skip. These consumers run only in final validation.
    expect(result.error, result.stderr).toBeUndefined();
    expect(result.status, `${result.stdout}\n${result.stderr}`).toBe(0);
  });
}
