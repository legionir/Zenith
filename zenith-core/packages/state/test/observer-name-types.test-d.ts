import { expectTypeOf } from 'vitest';
import { signal, setSignalObserver, type ReadonlySignal, type InspectedSignal } from '../src';

const readonly: ReadonlySignal<number> = signal(1);
const inspected: InspectedSignal = readonly;
expectTypeOf(inspected).toExtend<InspectedSignal>();
const off = setSignalObserver({
  onName(value) {
    void value.get();
    // @ts-expect-error A naming notification does not grant a write capability.
    value.set('not permitted');
    // @ts-expect-error Nor does it grant a nominal writable class identity.
    value.update(() => 1);
  },
});
off();
