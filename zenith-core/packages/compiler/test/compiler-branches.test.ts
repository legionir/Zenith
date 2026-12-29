import { describe, it, expect } from 'vitest';
import { analyzeTemplateTypes, compileTemplate, type TemplateStateTypes } from '@zenith/compiler';

const SCHEMA: TemplateStateTypes = {
  title: 'string',
  items: 'array',
  retryCount: 'number',
  submitForm: 'function',
  maybe: 'undefined',
};

describe('template typecheck edge branches', () => {
  it('handles malformed and edge-case markup without throwing', () => {
    const html = [
      '<div',
      '<div ',
      '<div =oops>',
      "<div zen-text='$title'>",
      '<div zen-text="$title>',
      '<div zen-text=$title></div>',
      '<div zen-text=$title/>',
      '<div zen-text=></div>',
      '<!-- closed -->',
      '<!-- unclosed',
      '</>',
      '</div',
      '</span>',
      '<!DOCTYPE html>',
      '<?xml',
      '<script>const x = 1;</script>',
      '<style>.x{}</style>',
      '<script>const y = 2;',
      '<div/>',
      '<div><span></div>',
    ].join('\n');
    const result = analyzeTemplateTypes(html, SCHEMA);
    expect(Array.isArray(result)).toBe(true);
  });

  it('walks every expression AST node kind and arrow parameter form', () => {
    const valid = [
      '<div zen-text="$items[0]"></div>',
      '<div zen-text="$items.filter(x => x)[0]"></div>',
      '<div zen-text="!$title"></div>',
      '<div zen-text="$title ? $retryCount : 0"></div>',
      '<div zen-text="[$title, $retryCount]"></div>',
      '<div zen-text="{ a: $title, b: $retryCount }"></div>',
      '<div zen-text="$retryCount + 1"></div>',
      '<div zen-text="$title && $retryCount"></div>',
      '<div zen-text="$title ?? $retryCount"></div>',
      '<div zen-text="42"></div>',
      '<div zen-text="$items.map((x, i) => x)"></div>',
    ];
    for (const html of valid) {
      expect(analyzeTemplateTypes(html, SCHEMA)).toEqual([]);
    }
  });

  it('covers model and action edge paths', () => {
    expect(analyzeTemplateTypes('<div zen-model="   "></div>', SCHEMA)).toEqual([]);
    expect(analyzeTemplateTypes('<div zen-model="[0]"></div>', SCHEMA)).toEqual([]);
    expect(analyzeTemplateTypes('<div zen-model="bogus"></div>', SCHEMA)[0]!.name).toBe('bogus');
    expect(analyzeTemplateTypes('<div zen-model="$bogus"></div>', SCHEMA)[0]!.name).toBe('$bogus');
    const noSuggestion = analyzeTemplateTypes('<div zen-model="zzzzzz"></div>', SCHEMA);
    expect(noSuggestion[0]!.suggestion).toBeUndefined();

    expect(analyzeTemplateTypes('<button zen-action:click="   "></button>', SCHEMA)).toEqual([]);
    expect(
      analyzeTemplateTypes(
        '<li zen-for="item in $items"><button zen-action:click="item"></button><button zen-action:click="$item"></button></li>',
        SCHEMA,
      ),
    ).toEqual([]);
    const unknownAction = analyzeTemplateTypes(
      '<button zen-action:click="zzzzzz"></button>',
      SCHEMA,
    );
    expect(unknownAction[0]!.suggestion).toBeUndefined();

    expect(analyzeTemplateTypes('<div zen-text="   "></div>', SCHEMA)).toEqual([]);
    expect(analyzeTemplateTypes('<div zen-ref="x"></div>', SCHEMA)).toEqual([]);
  });
});

describe('compiler for-directive emission branches', () => {
  it('falls back to runtime for malformed zen-for syntax', async () => {
    const res = await compileTemplate('<li zen-for="nonsense"></li>');
    expect(res.warnings.length).toBeGreaterThan(0);
    expect(res.runtimeDirectives.some((d) => d.directive === 'zen-for')).toBe(true);
  });

  it('emits key handling for item, index, field and complex expressions', async () => {
    const itemKey = await compileTemplate('<li zen-for="item in $items" zen-key="item"></li>');
    expect(itemKey.code).toContain('String(__item)');

    const indexKey = await compileTemplate('<li zen-for="item in $items" zen-key="index"></li>');
    expect(indexKey.code).toContain('String(__i)');

    const namedIndexKey = await compileTemplate(
      '<li zen-for="(item, idx) in $items" zen-key="idx"></li>',
    );
    expect(namedIndexKey.code).toContain('String(__i)');

    const fieldKey = await compileTemplate(
      '<li zen-for="item in $items" zen-key="item.user.profile.id"></li>',
    );
    expect(fieldKey.code).toContain('String(__item.user.profile.id)');

    const complexKey = await compileTemplate(
      '<li zen-for="item in $items" zen-key="item.id + index"></li>',
    );
    expect(complexKey.code).toContain('__item.id + __i');
  });
});
