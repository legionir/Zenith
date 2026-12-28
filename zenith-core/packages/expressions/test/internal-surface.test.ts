import { expect, it } from 'vitest';
import * as root from '../src/index';
import * as internal from '../src/internal';
import { compile } from '../src/index';
import { _Parser } from '../src/internal';
import type { _Token } from '../src/internal';

it('#56 `@zenith/expressions/internal` exposes the same lexer/parser symbols as the root (one token graph)', () => {
  const names = ['_lex', '_TokenType', '_Parser'] as const;
  const legacyNames = ['lex', 'TokenType', 'Parser'] as const;
  // #56: the lexer/parser surface moved OUT of the root entirely — the
  // internal entry is canonical now, and the root no longer exports it.
  // Internal-entry names are underscore-prefixed (API Extractor), and
  // `_ASTNode` / `_Token` are type-only so they never appear in `Object.keys`.
  for (const name of names) {
    expect((root as Record<string, unknown>)[name], name).toBeUndefined();
    expect((internal as Record<string, unknown>)[name], name).toBeDefined();
  }
  for (const name of legacyNames) {
    expect((internal as Record<string, unknown>)[name], name).toBeUndefined();
  }
  expect(Object.keys(internal).sort()).toEqual([...names].sort());
  // One token graph: the public compile path parses with the same Parser
  // the internal entry exposes (same AST for the same source).
  expect(new _Parser('1 + 2').parse()).toEqual(compile('1 + 2'));
});

// Type surface rides the same self-specifier facade (erased at runtime).
const _token: _Token | null = null;
void _token;
