import { defineOptions, s } from '@zenith/schema';
import type { TestRenderOptions } from './render';
import type { DirectiveTestOptions } from './directive';
// Validate only the record capability. Never infer its fields or clone state,
// since state may contain signals, getters, symbols and caller-owned objects.
const stateRecord = s.custom<Record<string, unknown>>(
  (value) => value !== null && typeof value === 'object' && !Array.isArray(value),
  'state record',
);
/**
 * The `renderOptions` constant.
 *
 * @internal
 */
export const renderOptions = /* @__PURE__ */ defineOptions<TestRenderOptions>(
  'RenderOptions',
  s.object({
    template: s.string(),
    state: s.optional(stateRecord),
    attachToBody: s.optional(s.boolean()),
  }),
);
/**
 * The `directiveTestOptions` constant.
 *
 * @internal
 */
export const directiveTestOptions = /* @__PURE__ */ defineOptions<DirectiveTestOptions>(
  'DirectiveTestOptions',
  s.object({ html: s.string(), state: s.optional(stateRecord) }),
);
