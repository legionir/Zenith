import type { CompiledTemplate, CompilerOptions } from './types';
import type { DirectiveInfo } from './syntax-types';
/** One mutable compilation session, never a fabricated compiler instance. @internal */
export interface CompileSession {
  /** The `options` property. */
  options: CompilerOptions;
  /** The `codeLines` property. */
  codeLines: string[];
  /** The `allExprs` property. */
  allExprs: string[];
  /** The `warnings` property. */
  warnings: string[];
  /** The `runtimeDirectives` property. */
  runtimeDirectives: CompiledTemplate['runtimeDirectives'];
  /** The `elementCount` property. */
  elementCount: number;
  /** The `effectCount` property. */
  effectCount: number;
  /** The `varCounter` property. */
  varCounter: number;
}
/**
 * Represents the `DirectiveInput` API type.
 *
 * @internal
 */
export interface DirectiveInput {
  /** The `session` property. */
  session: CompileSession;
  /** The `varName` property. */
  varName: string;
  /** The `parentVar` property. */
  parentVar: string;
  /** The `allDirectives` property. */
  allDirectives: DirectiveInfo[];
  /** The `el` property. */
  el: Element;
}
