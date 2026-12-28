// packages/charts/src/types.ts
//
// Chart shapes, frozen defaults and the options schema. The schema carries a
// small runtime (defineOptions) but no DOM/SVG code, so validators and
// type-only consumers never pull the renderers into their graph.
import { s, defineOptions, type Schema } from '@zenith/schema';
import type { ReadonlySignal } from '@zenith/state';
import type { Disposable } from '@zenith/shared';

/**
 * Represents the `ChartType` API type.
 *
 * @public
 */
export type ChartType = 'line' | 'area' | 'bar' | 'pie' | 'scatter';

/**
 * Represents the `ChartRow` API type.
 *
 * @public
 */
export type ChartRow = Record<string, string | number | Date | null | undefined>;

/**
 * Represents the `ChartSeries` API type.
 *
 * @public
 */
export interface ChartSeries {
  /** The `key` property. */
  key: string;
  /** The `label` property. */
  label?: string;
  /** The `color` property. */
  color?: string;
}

/**
 * Represents the `ChartOptions` API type.
 *
 * @public
 */
export interface ChartOptions {
  /** The `type` property. */
  type: ChartType;
  /** The `data` property. */
  data: ChartRow[] | ReadonlySignal<ChartRow[]>;
  /** The `x` property. */
  x: string;
  /** The `y` property. */
  y: string | string[];
  /** The `series` property. */
  series?: ChartSeries[];
  /** The `width` property. */
  width?: number;
  /** The `height` property. */
  height?: number;
  /** The `legend` property. */
  legend?: boolean;
  /** The `tooltip` property. */
  tooltip?: boolean;
  /** The `animate` property. */
  animate?: boolean;
  /** The `locale` property. */
  locale?: string;
  /** The `a11yTable` property. */
  a11yTable?: boolean;
  /** The `title` property. */
  title?: string;
  /** The `colors` property. */
  colors?: string[];
}

/**
 * Represents the `Chart` API type.
 *
 * @public
 */
export interface Chart extends Disposable {
  /** Handles the `update` operation. */
  update(data: ChartRow[]): void;
  /** Handles the `resize` operation. */
  resize(): void;
  /** Handles the `toImage` operation. */
  toImage(): string;
  /** Handles the `dispose` operation. */
  dispose(): void;
}

/**
 * #53 / #169: پیش‌فرض‌های منجمد charts.
 * @default \{ height: 300, legend: true, tooltip: true, animate: true, a11yTable: true, locale: 'en-US' \}
 * @since 1.4.0
 *
 * @public
 */
export const DEFAULTS = /* @__PURE__ */ Object.freeze({
  height: 300,
  width: 480,
  legend: true,
  tooltip: true,
  animate: true,
  a11yTable: true,
  locale: 'en-US' as string,
});

/**
 * The `chartOptionsSchema` constant.
 *
 * @public
 */
export const chartOptionsSchema = defineOptions<ChartOptions>(
  'ChartOptions',
  s.object({
    type: s.enum(['line', 'area', 'bar', 'pie', 'scatter'] as const),
    x: s.string(),
    y: s.union([s.string(), s.array(s.string())]) as unknown as Schema<string | string[]>,
    height: s.default(s.number(), DEFAULTS.height),
    legend: s.default(s.boolean(), DEFAULTS.legend),
    tooltip: s.default(s.boolean(), DEFAULTS.tooltip),
    animate: s.default(s.boolean(), DEFAULTS.animate),
    a11yTable: s.default(s.boolean(), DEFAULTS.a11yTable),
    locale: s.default(s.string(), DEFAULTS.locale),
  }) as unknown as Schema<ChartOptions>,
);

/** Shared categorical palette for series and pie slices. */
export const PALETTE = /* @__PURE__ */ Object.freeze([
  '#4f7cff',
  '#34a853',
  '#f9a825',
  '#d93025',
  '#9c27b0',
  '#00bcd4',
  '#ff7043',
  '#607d8b',
]);
