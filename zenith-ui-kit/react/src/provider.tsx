import { createContext, useContext, useEffect, type ReactNode } from 'react';
import type { ZenithConfig } from '@zenith/ui-elements/core/zen';
import { Zen } from '@zenith/ui-elements/core/zen';
import { initRipple } from '@zenith/ui-elements/directives/ripple';
import { ZenKeyboard } from '@zenith/ui-elements/mobile/zen-keyboard';
import { ZenSafeArea } from '@zenith/ui-elements/mobile/zen-safe-area';
import { ZenBackHandler } from '@zenith/ui-elements/mobile/zen-back-handler';
import { ZenPWA } from '@zenith/ui-elements/pwa';
import { ZenDevPanel } from '@zenith/ui-elements/dev';
import { ZenReactAdapter } from './adapter';

export interface ZenithProviderConfig extends ZenithConfig {
  readonly keyboard?: boolean;
  readonly safeArea?: boolean;
  readonly backHandler?: boolean;
  readonly ripple?: boolean;
  readonly pwaServiceWorkerUrl?: string;
  readonly devPanel?: boolean;
}

export interface ZenithProviderProps {
  readonly config?: ZenithProviderConfig;
  readonly children?: ReactNode;
}

export const ZenithContext = createContext<ZenithProviderConfig | null>(null);

let rippleInitialized = false;
const pwaInitializedUrls = new Set<string>();

/**
 * React provider mirroring Angular's `provideZenith`:
 * registers custom elements, installs ripple / safe-area / keyboard / back-handler
 * integrations, optionally boots PWA & dev panel, and initialises `Zen`.
 */
export function ZenithProvider({ config = {}, children }: ZenithProviderProps) {
  const {
    keyboard,
    safeArea,
    backHandler,
    ripple,
    pwaServiceWorkerUrl,
    devPanel,
    theme,
    rtl,
    locale,
    debug,
  } = config;

  useEffect(() => {
    ZenReactAdapter.register();

    if (ripple !== false && !rippleInitialized && typeof document !== 'undefined') {
      rippleInitialized = true;
      initRipple();
    }

    if (typeof window !== 'undefined') {
      if (safeArea !== false) {
        ZenSafeArea.init();
      }
      if (keyboard !== false) {
        ZenKeyboard.init();
      }
      if (backHandler !== false) {
        ZenBackHandler.init();
      }
      if (pwaServiceWorkerUrl && !pwaInitializedUrls.has(pwaServiceWorkerUrl)) {
        pwaInitializedUrls.add(pwaServiceWorkerUrl);
        void ZenPWA.init(pwaServiceWorkerUrl);
      }
      if (devPanel) {
        ZenDevPanel.init();
      }
    }

    void Zen.init(config);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    keyboard,
    safeArea,
    backHandler,
    ripple,
    pwaServiceWorkerUrl,
    devPanel,
    theme,
    rtl,
    locale,
    debug,
  ]);

  useEffect(() => {
    return () => {
      if (typeof window === 'undefined') return;
      if (safeArea !== false) {
        ZenSafeArea.destroy();
      }
      if (keyboard !== false) {
        ZenKeyboard.destroy();
      }
      if (backHandler !== false) {
        ZenBackHandler.destroy();
      }
      if (devPanel) {
        ZenDevPanel.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    keyboard,
    safeArea,
    backHandler,
    devPanel,
    pwaServiceWorkerUrl,
    ripple,
    theme,
    rtl,
    locale,
    debug,
  ]);

  return <ZenithContext.Provider value={config}>{children}</ZenithContext.Provider>;
}

ZenithProvider.displayName = 'ZenithProvider';

/** Read the config passed to the nearest `<ZenithProvider>`. */
export function useZenith(): ZenithProviderConfig {
  const config = useContext(ZenithContext);
  if (!config) {
    throw new Error('useZenith must be used within a <ZenithProvider>.');
  }
  return config;
}
