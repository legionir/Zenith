// packages/charts/test/charts-extra.test.ts
// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { renderChartSvg, chartOptionsSchema } from '../src/index';

describe('@zenith/charts edge inputs', () => {
  it('renders empty data without throwing and omits series marks', () => {
    const svg = renderChartSvg({ type: 'line', data: [], x: 'day', y: 'value' }, []);
    expect(svg).toContain('<svg');
    expect(svg).toContain('</svg>');
    expect(svg).not.toContain('<polyline');
    expect(svg).not.toContain('<circle');
  });

  it('escapes XML-special characters in title and labels', () => {
    const rows = [{ day: '<a>&"x"</a>', value: 5 }];
    const svg = renderChartSvg(
      { type: 'bar', data: rows, x: 'day', y: 'value', title: 'A & <B> "C"' },
      rows,
    );
    expect(svg).toContain('aria-label="A &amp; &lt;B&gt; &#x22;C&#x22;"');
    expect(svg).not.toContain('<a>');
    expect(svg).toContain('&lt;a&gt;&amp;&#x22;x&#x22;&lt;/a&gt;');
  });

  it('handles multiple y keys, non-numeric values and legend options', () => {
    const rows = [
      { day: 1, a: 4, b: -2 },
      { day: 2, a: 'oops', b: 3 },
    ];
    const svg = renderChartSvg(
      { type: 'bar', data: rows, x: 'day', y: ['a', 'b'], legend: false },
      rows,
    );
    expect(svg).toContain('<rect');
    expect(svg).not.toContain('zen-chart-legend');

    const single = renderChartSvg(
      { type: 'line', data: [{ day: 'only', value: 0 }], x: 'day', y: 'value' },
      [{ day: 'only', value: 0 }],
    );
    expect(single).toContain('<polyline');
  });

  it('chart options schema rejects an unknown chart type', () => {
    expect(() =>
      chartOptionsSchema.parse({ type: 'radar', data: [], x: 'day', y: 'value' }),
    ).toThrow();
  });
});
