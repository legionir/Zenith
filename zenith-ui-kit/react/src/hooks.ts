import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type DependencyList,
} from 'react';
import { zenCore, type ZenThemeMode } from '@zenith/ui-elements/core/zen-core';
import { Zen } from '@zenith/ui-elements/core/zen';
import {
  ZenNotificationManager,
  type ZenNotificationConfig,
  type ZenNotificationOptions,
  type ZenNotificationType,
} from '@zenith/ui-elements/core/zen-notification-manager';
import {
  ZenKeyboard,
  type ZenKeyboardState,
} from '@zenith/ui-elements/mobile/zen-keyboard';
import {
  ZenModalSystem,
  type ZenDialogDefinition,
  type ZenModalSystemConfig,
  type ZenSheetDefinition,
} from '@zenith/ui-elements/dx/zen-modal-system';

export type ResolvedZenTheme = 'light' | 'dark';

export interface UseZenThemeResult {
  /** Resolved (effective) theme after applying system/auto preference. */
  readonly theme: ResolvedZenTheme;
  /** Alias of `theme` for parity with theme providers. */
  readonly resolvedTheme: ResolvedZenTheme;
  readonly isDark: boolean;
  /** Raw configured theme (`light` | `dark` | `system` | `auto` | custom). */
  readonly rawTheme: string;
  setTheme(theme: ZenThemeMode | string): void;
  toggleTheme(): ResolvedZenTheme;
}

/**
 * Subscribe to the shared Zenith theme authority and expose theme controls.
 */
export function useZenTheme(): UseZenThemeResult {
  const [theme, setTheme] = useState<ResolvedZenTheme>(() => zenCore.resolveTheme());
  const [rawTheme, setRawTheme] = useState<string>(() => String(zenCore.getConfig().theme));

  useEffect(() => {
    const unsubscribe = zenCore.onThemeChange((resolved, raw) => {
      setTheme(resolved);
      setRawTheme(raw);
    });
    // Catch changes that happened between the initial render and subscription.
    setTheme(zenCore.resolveTheme());
    setRawTheme(String(zenCore.getConfig().theme));
    return unsubscribe;
  }, []);

  const setThemeCallback = useCallback((next: ZenThemeMode | string) => {
    Zen.setTheme(next);
  }, []);

  const toggleTheme = useCallback((): ResolvedZenTheme => {
    const next: ResolvedZenTheme = zenCore.resolveTheme() === 'dark' ? 'light' : 'dark';
    Zen.setTheme(next);
    return next;
  }, []);

  return useMemo(
    () => ({
      theme,
      resolvedTheme: theme,
      isDark: theme === 'dark',
      rawTheme,
      setTheme: setThemeCallback,
      toggleTheme,
    }),
    [theme, rawTheme, setThemeCallback, toggleTheme]
  );
}

export interface UseZenKeyboardOptions {
  /** Initialise the global keyboard manager on mount (default: true). */
  readonly init?: boolean;
}

export interface ZenKeyboardHookState extends ZenKeyboardState {
  readonly isOpen: boolean;
}

/**
 * Live virtual-keyboard state from the shared `zen:keyboard` event-bus channel.
 * `ZenKeyboard` emits on the Zenith event bus (not a window CustomEvent).
 */
export function useZenKeyboard(options: UseZenKeyboardOptions = {}): ZenKeyboardHookState {
  const shouldInit = options.init !== false;
  const [state, setState] = useState<ZenKeyboardState>(() => ZenKeyboard.getState());

  useEffect(() => {
    if (shouldInit) {
      ZenKeyboard.init();
    }
    setState(ZenKeyboard.getState());
    const unsubscribe = Zen.on<ZenKeyboardState>('zen:keyboard', (payload) => {
      if (payload && typeof payload === 'object') {
        setState(payload);
      } else {
        setState(ZenKeyboard.getState());
      }
    });
    return unsubscribe;
  }, [shouldInit]);

  return useMemo(
    () => ({
      open: state.open,
      height: state.height,
      viewportHeight: state.viewportHeight,
      isOpen: state.open,
    }),
    [state]
  );
}

function notificationShow(
  message: string,
  type?: ZenNotificationType | 'error',
  duration?: number
): string;
function notificationShow(options: ZenNotificationOptions): string;
function notificationShow(
  first: string | ZenNotificationOptions,
  type?: ZenNotificationType | 'error',
  duration?: number
): string {
  if (typeof first === 'string') {
    return ZenNotificationManager.show(first, type ?? 'info', duration);
  }
  return ZenNotificationManager.show(first);
}

export interface ZenNotificationApi {
  show(message: string, type?: ZenNotificationType | 'error', duration?: number): string;
  show(options: ZenNotificationOptions): string;
  success(message: string, duration?: number): string;
  error(message: string, duration?: number): string;
  warning(message: string, duration?: number): string;
  info(message: string, duration?: number): string;
  dismiss(id: string): void;
  clear(): void;
  configure(config: Partial<ZenNotificationConfig>): void;
}

/** Imperative toast/notification helpers backed by `ZenNotificationManager`. */
export function useZenNotification(): ZenNotificationApi {
  return useMemo<ZenNotificationApi>(
    () => ({
      show: notificationShow,
      success: (message, duration = 3500) =>
        ZenNotificationManager.show(message, 'success', duration),
      error: (message, duration = 4500) =>
        ZenNotificationManager.show(message, 'danger', duration),
      warning: (message, duration = 4000) =>
        ZenNotificationManager.show(message, 'warning', duration),
      info: (message, duration = 3500) =>
        ZenNotificationManager.show(message, 'info', duration),
      dismiss: (id) => ZenNotificationManager.dismiss(id),
      clear: () => ZenNotificationManager.clear(),
      configure: (config) => ZenNotificationManager.configure(config),
    }),
    []
  );
}

export interface ZenModalApi {
  readonly openIds: readonly string[];
  openSheet<T = unknown>(
    name: string,
    options?: { props?: Record<string, unknown> }
  ): Promise<T | undefined>;
  openDialog<T = boolean>(
    name: string,
    options?: { props?: Record<string, unknown> }
  ): Promise<T | undefined>;
  configure(config: ZenModalSystemConfig): void;
  getSheet(name: string): ZenSheetDefinition | undefined;
  getDialog(name: string): ZenDialogDefinition | undefined;
}

/** Promise-based sheet/dialog helpers backed by `ZenModalSystem`. */
export function useZenModal(): ZenModalApi {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const counterRef = useRef(0);

  const openSheet = useCallback(
    <T = unknown>(
      name: string,
      options: { props?: Record<string, unknown> } = {}
    ): Promise<T | undefined> => {
      const token = `sheet:${name}:${Date.now()}:${++counterRef.current}`;
      setOpenIds((ids) => [...ids, token]);
      return ZenModalSystem.openSheet<T>(name, options).finally(() => {
        setOpenIds((ids) => ids.filter((id) => id !== token));
      });
    },
    []
  );

  const openDialog = useCallback(
    <T = boolean>(
      name: string,
      options: { props?: Record<string, unknown> } = {}
    ): Promise<T | undefined> => {
      const token = `dialog:${name}:${Date.now()}:${++counterRef.current}`;
      setOpenIds((ids) => [...ids, token]);
      return ZenModalSystem.openDialog<T>(name, options).finally(() => {
        setOpenIds((ids) => ids.filter((id) => id !== token));
      });
    },
    []
  );

  const configure = useCallback((config: ZenModalSystemConfig) => {
    ZenModalSystem.configure(config);
  }, []);
  const getSheet = useCallback((name: string) => ZenModalSystem.getSheet(name), []);
  const getDialog = useCallback((name: string) => ZenModalSystem.getDialog(name), []);

  return useMemo(
    () => ({ openIds, openSheet, openDialog, configure, getSheet, getDialog }),
    [openIds, openSheet, openDialog, configure, getSheet, getDialog]
  );
}

/**
 * Subscribe to the Zenith global event bus inside a component.
 * Uses the latest handler without re-subscribing unless `eventName` or `deps` change.
 */
export function useZenEvent<T = unknown>(
  eventName: string,
  handler: (payload: T) => void,
  deps: DependencyList = []
): void {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    return Zen.on<T>(eventName, (payload) => {
      handlerRef.current(payload);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventName, ...deps]);
}
