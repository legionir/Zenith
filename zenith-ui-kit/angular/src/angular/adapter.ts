import { registerComponents } from '@zenith/ui-elements/components';

export interface AngularAdapterSummary {
  readonly schema: 'CUSTOM_ELEMENTS_SCHEMA';
  readonly customElementPrefix: 'zen-';
  register(): void;
  directiveSelectors: readonly string[];
}

export class ZenAngularAdapter {
  static readonly directiveSelectors: readonly string[] = [
    'zenPullGuard',
    'zenSafeArea',
    'zenValueAccessor',
    'zenT',
  ];

  static register(): void {
    registerComponents();
  }

  static getInfo(): AngularAdapterSummary {
    return {
      schema: 'CUSTOM_ELEMENTS_SCHEMA',
      customElementPrefix: 'zen-',
      register: () => registerComponents(),
      directiveSelectors: this.directiveSelectors,
    };
  }
}
