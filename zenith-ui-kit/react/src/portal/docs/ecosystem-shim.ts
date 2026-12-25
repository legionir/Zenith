/**
 * Compatibility layer for the ecosystem doc page (`@zenith/ecosystem`).
 * Re-exports the framework-free tooling classes from the monorepo tools.
 */
export { ZenCLI } from '../../../../tools/cli/src/index';
export {
  ZenTreeShaker,
  ZenCodeSplitter,
  ZenImageOptimizer,
  ZenFontSubset,
  ZenCriticalCSS,
} from '../../../../tools/optimizer/src/index';
export { ZenFigmaPlugin } from '../../../../tools/figma-plugin/src/index';
export { ZenStorybookPlugin } from '../../../../tools/storybook-preset/src/index';
