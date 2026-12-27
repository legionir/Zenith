import { describe, it, expect } from 'vitest';
import {
  extractDependencies,
  extractAllDependencies,
  buildDependencyGraph,
  hasOverlap,
} from '../src/index';

describe('@zenith/dependency-graph edge cases', () => {
  it('returns an empty list for invalid or signal-free expressions', () => {
    expect(extractDependencies('$a +')).toEqual([]);
    expect(extractDependencies('1 + 2')).toEqual([]);
    expect(extractAllDependencies(['plain', ''])).toEqual([]);
  });

  it('walks logical, unary, conditional, call and object expressions', () => {
    expect(extractDependencies('$a && $b').map((d) => d.signal)).toEqual(['a', 'b']);
    expect(extractDependencies('!$ready').map((d) => d.signal)).toEqual(['ready']);
    expect(extractDependencies('$flag ? $yes : $no').map((d) => d.signal)).toEqual([
      'flag',
      'yes',
      'no',
    ]);
    expect(extractDependencies('format($name)').map((d) => d.signal)).toEqual(['name']);
    expect(extractDependencies('{ key: $value }').map((d) => d.signal)).toEqual(['value']);
  });

  it('deduplicates across expressions and detects no overlap', () => {
    const all = extractAllDependencies(['$user.name', '$user.name + $count', '$count']);
    expect(all.map((d) => d.signal)).toEqual(['user', 'count']);

    const graph = buildDependencyGraph({ title: '$page.title', empty: '42' });
    expect(graph.title).toHaveLength(1);
    expect(graph.empty).toEqual([]);

    expect(
      hasOverlap(
        [{ signal: 'user', path: ['profile'], computed: false }],
        [{ signal: 'user', path: ['settings'], computed: false }],
      ),
    ).toBe(false);
    expect(hasOverlap([], [{ signal: 'count', path: [], computed: false }])).toBe(false);
  });
});
