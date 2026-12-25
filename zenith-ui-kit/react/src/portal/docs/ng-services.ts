/**
 * Runtime shim for `@zenith/angular` used by the ported doc pages:
 * the injectable services and provider helper from the Angular package, wired
 * to the shared core through the portal runtime's signal/DI layer.
 */
import { ElementRef, computed, inject, registerProvider, signal } from './runtime';
import { zenCore } from '@zenith/ui-elements/core/zen-core';
import { Zen } from '@zenith/ui-elements/core/zen';
import type { ZenithConfig } from '@zenith/ui-elements/core/zen';
import { ZenNotificationManager } from '@zenith/ui-elements/core/zen-notification-manager';
import type { ZenNotificationType } from '@zenith/ui-elements/core/zen-notification-manager';
import { ZenKeyboard } from '@zenith/ui-elements/mobile/zen-keyboard';
import type { ZenKeyboardState } from '@zenith/ui-elements/mobile/zen-keyboard';
import { ZenModalSystem } from '@zenith/ui-elements/dx/zen-modal-system';
import { ZenPullGuard } from '@zenith/ui-elements/mobile/zen-pull-guard';
import { ZenSafeArea } from '@zenith/ui-elements/mobile/zen-safe-area';
import { ZenBackHandler } from '@zenith/ui-elements/mobile/zen-back-handler';
import { ZenPWA } from '@zenith/ui-elements/pwa';
import { ZenDevPanel } from '@zenith/ui-elements/dev';
import { ZenI18n } from '@zenith/ui-elements/i18n';
import { registerComponents } from '@zenith/ui-elements/components';
import { initRipple } from '@zenith/ui-elements/directives/ripple';

export type ResolvedZenTheme = 'light' | 'dark';

export class ZenThemeService {
  private readonly themeSignal = signal<ResolvedZenTheme>(zenCore.resolveTheme());
  readonly theme = this.themeSignal.asReadonly();
  readonly isDark = computed(() => this.themeSignal() === 'dark');

  private readonly unsubscribe = zenCore.onThemeChange((next) => {
    // Theme notifications may fire during template evaluation.
    queueMicrotask(() => this.themeSignal.set(next));
  });

  setTheme(theme: ResolvedZenTheme): void {
    Zen.setTheme(theme);
  }

  toggleTheme(): ResolvedZenTheme {
    const next: ResolvedZenTheme = this.themeSignal() === 'dark' ? 'light' : 'dark';
    Zen.setTheme(next);
    return next;
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }
}

export class ZenKeyboardService {
  private readonly stateSignal = signal<ZenKeyboardState>(ZenKeyboard.getState());

  readonly isOpen = computed(() => this.stateSignal().open);
  readonly height = computed(() => this.stateSignal().height);
  readonly viewportHeight = computed(() => this.stateSignal().viewportHeight);

  private readonly listener = (event: Event) => {
    const custom = event as CustomEvent<ZenKeyboardState>;
    if (custom.detail) {
      this.stateSignal.set(custom.detail);
    }
  };

  constructor() {
    if (typeof window !== 'undefined') {
      ZenKeyboard.init();
      window.addEventListener('zen:keyboard', this.listener);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('zen:keyboard', this.listener);
    }
  }
}

export class ZenModalService {
  readonly openIds = signal<string[]>([]);

  openSheet<T = unknown>(
    name: string,
    options: { props?: Record<string, unknown> } = {},
  ): Promise<T | undefined> {
    const token = `sheet:${name}:${Date.now()}`;
    this.openIds.update((ids: string[]) => [...ids, token]);
    return ZenModalSystem.openSheet<T>(name, options).finally(() => {
      this.openIds.update((ids: string[]) => ids.filter((id: string) => id !== token));
    });
  }

  openDialog<T = boolean>(
    name: string,
    options: { props?: Record<string, unknown> } = {},
  ): Promise<T | undefined> {
    const token = `dialog:${name}:${Date.now()}`;
    this.openIds.update((ids: string[]) => [...ids, token]);
    return ZenModalSystem.openDialog<T>(name, options).finally(() => {
      this.openIds.update((ids: string[]) => ids.filter((id: string) => id !== token));
    });
  }
}

export class ZenNotificationService {
  show(message: string, type: ZenNotificationType | 'error' = 'info', duration = 3500): void {
    ZenNotificationManager.show(message, type, duration);
  }

  success(message: string, duration = 3500): void {
    ZenNotificationManager.show(message, 'success', duration);
  }

  error(message: string, duration = 4500): void {
    ZenNotificationManager.show(message, 'danger', duration);
  }

  warning(message: string, duration = 4000): void {
    ZenNotificationManager.show(message, 'warning', duration);
  }

  info(message: string, duration = 3500): void {
    ZenNotificationManager.show(message, 'info', duration);
  }
}

/* ------------------------------------------------------------------ */
/* Directives (attribute selectors are inert in the portal; the static  */
/* attributes stay on the host elements and the classes exist for the   */
/* few doc pages that import them for display purposes).                */
/* ------------------------------------------------------------------ */

export class ZenPullGuardDirective {
  readonly blockTop = () => true;
  readonly blockBottom = () => false;
  private unguard: (() => void) | null = null;
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    if (typeof window !== 'undefined' && this.el?.nativeElement) {
      this.unguard = ZenPullGuard.guard(this.el.nativeElement, {
        blockTop: this.blockTop(),
        blockBottom: this.blockBottom(),
      });
    }
  }

  ngOnDestroy(): void {
    this.unguard?.();
    this.unguard = null;
  }
}

export class ZenSafeAreaDirective {
  readonly zenSafeArea = () => 'all' as const;
  constructor() {
    if (typeof window !== 'undefined') ZenSafeArea.init();
  }
}

export class ZenValueAccessorDirective {
  private onChange: (value: unknown) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  writeValue(): void {}
  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(): void {}
  ngOnDestroy(): void {
    void this.onChange;
    void this.onTouched;
  }
}

export class ZenTDirective {
  key = '';
  name: string | number | undefined;
  count: number | undefined;
  params: Record<string, string | number> = {};

  translate(): void {
    if (!this.key) return;
    const mergedParams: Record<string, string | number> = { ...this.params };
    if (this.name !== undefined) mergedParams['name'] = this.name;
    if (this.count !== undefined) mergedParams['count'] = this.count;
    ZenI18n.t(this.key, mergedParams);
  }
}

/* ------------------------------------------------------------------ */
/* Provider                                                            */
/* ------------------------------------------------------------------ */

export interface ZenithProviderConfig extends ZenithConfig {
  readonly keyboard?: boolean;
  readonly safeArea?: boolean;
  readonly backHandler?: boolean;
  readonly ripple?: boolean;
  readonly pwaServiceWorkerUrl?: string;
  readonly devPanel?: boolean;
}

export const ZENITH_CONFIG = { name: 'ZENITH_CONFIG' };

export function provideZenith(config: ZenithProviderConfig = {}): unknown {
  return {
    provide: ZENITH_CONFIG,
    useValue: config,
    initializer: async () => {
      registerComponents();

      if (config.ripple !== false) {
        initRipple();
      }

      if (typeof window !== 'undefined') {
        if (config.safeArea !== false) {
          ZenSafeArea.init();
        }
        if (config.keyboard !== false) {
          ZenKeyboard.init();
        }
        if (config.backHandler !== false) {
          ZenBackHandler.init();
        }
        if (config.pwaServiceWorkerUrl) {
          void ZenPWA.init(config.pwaServiceWorkerUrl);
        }
        if (config.devPanel) {
          ZenDevPanel.init();
        }
      }

      await Zen.init(config);
    },
  };
}

/* ------------------------------------------------------------------ */
/* Adapter                                                             */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/* Root-provider registration (singletons mirror Angular's providedIn)  */
/* ------------------------------------------------------------------ */

let themeSingleton: ZenThemeService | null = null;
let keyboardSingleton: ZenKeyboardService | null = null;
let modalSingleton: ZenModalService | null = null;
let notificationSingleton: ZenNotificationService | null = null;

registerProvider(ZenThemeService, () => (themeSingleton ??= new ZenThemeService()));
registerProvider(ZenKeyboardService, () => (keyboardSingleton ??= new ZenKeyboardService()));
registerProvider(ZenModalService, () => (modalSingleton ??= new ZenModalService()));
registerProvider(ZenNotificationService, () => (notificationSingleton ??= new ZenNotificationService()));
