import { expectTypeOf } from 'vitest';
import type { createVirtualList } from '../src';

expectTypeOf<Parameters<typeof createVirtualList>[0]['container']>().toEqualTypeOf<
  HTMLElement | string
>();
expectTypeOf<Parameters<typeof createVirtualList>[0]['renderItem']>().toEqualTypeOf<
  (item: unknown, index: number) => HTMLElement
>();
