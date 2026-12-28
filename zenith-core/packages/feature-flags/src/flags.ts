// packages/feature-flags/src/flags.ts
//
// @zenith/feature-flags (#168) — پرچم‌های ویژگی واکنشی L2:
//   flag(name, def) → ReadonlySignal<boolean>
//   variant(name) → ReadonlySignal<string|null>
//   rollout پایدار hash(userId)，バaootstrap برای SSR بدون فلیکر.

import {
  signal,
  computed,
  createOwner,
  disposeOwner,
  type Signal,
  type ReadonlySignal,
} from '@zenith/state';
import { createStorage, type ZenithStorage } from '@zenith/storage';
import { createReservedError } from '@zenith/errors';
import type { Disposable, Cleanup } from '@zenith/shared';

/**
 * Represents the `FlagValue` API type.
 *
 * @public
 */
export type FlagValue =
  | boolean
  | {
      /** The `enabled` property. */
      /** The `enabled` property. */
      enabled: boolean; /** The `rollout` property. */
      /** The `rollout` property. */
      rollout?: number; /** The `variant` property. */
      /** The `variant` property. */
      variant?: string;
    };
/**
 * Represents the `FlagSource` API type.
 *
 * @public
 */
export type FlagSource =
  Record<string, FlagValue> | ((context: FlagContext) => Promise<Record<string, FlagValue>>);

/**
 * Represents the `FlagContext` API type.
 *
 * @public
 */
export interface FlagContext {
  /** The `userId` property. */
  userId?: string;
  /** The `roles` property. */
  roles?: string[];
  /** Additional indexed entries. */
  [key: string]: unknown;
}

/**
 * Represents the `FlagsOptions` API type.
 *
 * @public
 */
export interface FlagsOptions {
  /** The `source` property. */
  source: FlagSource;
  /** The `context` property. */
  context?: FlagContext;
  /** The `rollout` property. */
  rollout?: 'hash' | 'random';
  /** The `persist` property. */
  persist?: boolean;
  /** The `storageKey` property. */
  storageKey?: string;
  /** The `refreshInterval` property. */
  refreshInterval?: number;
  /** SSR: دیتای اولیه برای جلوگیری از flicker */
  bootstrap?: Record<string, FlagValue>;
  /** The `storage` property. */
  storage?: ZenithStorage;
}

/**
 * Represents the `Flags` API type.
 *
 * @public
 */
export interface Flags extends Disposable {
  /** Handles the `flag` operation. */
  flag(name: string, def?: boolean): ReadonlySignal<boolean>;
  /** Handles the `variant` operation. */
  variant(name: string): ReadonlySignal<string | null>;
  /** Handles the `setContext` operation. */
  setContext(next: FlagContext): void;
  /** Handles the `override` operation. */
  override(name: string, value: FlagValue): Cleanup;
  /** Handles the `refresh` operation. */
  refresh(): Promise<void>;
  /** Handles the `dispose` operation. */
  dispose(): void;
}

/**
 * #53 / #168: پیش‌فرض‌های منجمد feature-flags.
 * @default \{ rollout: 'hash', persist: false, storageKey: 'zen.flags', refreshInterval: 0 \}
 * @since 1.4.0
 *
 * @public
 */
export const DEFAULTS = /* @__PURE__ */ Object.freeze({
  rollout: 'hash' as const,
  persist: false,
  storageKey: 'zen.flags',
  refreshInterval: 0,
});

/**
 * #168: rollout پایدار — hash یکسان برای یک userId+flag همیشه نتیجهٔ یکسان.
 * FNV-1a ساده و قطعی (بدون crypto چون hot path است).
 *
 * @public
 */
export function stableHashRollout(name: string, userId: string): number {
  const key = `${name}:${userId}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    // Math.imul 32-bit FNV prime multiply.
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h % 100;
}

function normalize(
  value: FlagValue | undefined,
  def: boolean,
): { enabled: boolean; variant: string | null } {
  if (value === undefined) return { enabled: def, variant: null };
  if (typeof value === 'boolean') return { enabled: value, variant: null };
  return { enabled: Boolean(value.enabled), variant: value.variant ?? null };
}

/**
 * Handles the `createFlags` operation.
 *
 * @public
 */
export function createFlags(options: FlagsOptions): Flags {
  const opts = { ...DEFAULTS, ...options };
  let data: Record<string, FlagValue> = {};
  const overrides: Signal<Record<string, FlagValue>> = signal({});
  const contextSig: Signal<FlagContext> = signal(opts.context ?? {});
  const tick: Signal<number> = signal(0); // برای ایجاد واکنش به refreshAsync

  if (typeof opts.source !== 'function') {
    data = { ...opts.source };
  }
  if (opts.bootstrap) {
    data = { ...data, ...opts.bootstrap };
  }

  let storage: ZenithStorage | null = null;
  if (opts.persist) {
    try {
      storage = opts.storage ?? createStorage({ namespace: '' });
      const cached = storage.get(opts.storageKey) as Record<string, FlagValue> | null;
      if (cached) data = { ...cached, ...data };
    } catch (cause) {
      throw createReservedError('ZEN-2202', { cause });
    }
  }

  const computeEnabled = (name: string, def: boolean): boolean => {
    const all = overrides.get();
    const raw: FlagValue | undefined = name in all ? all[name] : data[name];
    const { enabled, variant } = normalize(raw, def);
    if (!enabled) return false;
    if (typeof raw === 'object' && raw !== null && typeof raw.rollout === 'number') {
      const pct = Math.max(0, Math.min(100, raw.rollout));
      if (pct >= 100) return true;
      if (pct <= 0) return false;
      const ctx = contextSig.get();
      if (opts.rollout === 'random') {
        // rollout تصادفی نیازی به امنیت رمزنگاری ندارد — نتیجه فقط برای تجربهٔ کاربر است.
        // eslint-disable-next-line no-restricted-syntax -- rollout=random: تصادف غیرامنیتی UI (نه token).
        return Math.random() * 100 < pct;
      }
      const uid = ctx.userId ?? 'anonymous';
      return stableHashRollout(name, uid) < pct;
    }
    void variant;
    return true;
  };

  const computeVariant = (name: string): string | null => {
    const all = overrides.get();
    const raw: FlagValue | undefined = name in all ? all[name] : data[name];
    if (raw === undefined || raw === null || typeof raw === 'boolean') return null;
    return raw.variant ?? null;
  };

  // Own the cached computed signals explicitly: the first read may happen inside
  // a render effect, and inheriting that effect's owner would dispose the flag
  // when the effect re-runs, silently freezing later overrides (DEC-059).
  const computedOwner = createOwner(null);
  const flagCache = new Map<string, ReadonlySignal<boolean>>();
  const variantCache = new Map<string, ReadonlySignal<string | null>>();

  const client: Flags = {
    flag(name: string, def = false): ReadonlySignal<boolean> {
      let sig = flagCache.get(name);
      if (!sig) {
        sig = computed(
          () => {
            tick.get();
            const exists = name in data || name in overrides.get();
            if (!exists && globalThis.__ZENITH_DEV__ !== false && !def) {
              throw createReservedError('ZEN-2201', { details: { flag: name } });
            }
            return computeEnabled(name, def);
          },
          { owner: computedOwner },
        ) as ReadonlySignal<boolean>;
        flagCache.set(name, sig);
      }
      return sig;
    },
    variant(name: string): ReadonlySignal<string | null> {
      let sig = variantCache.get(name);
      if (!sig) {
        sig = computed(
          () => {
            tick.get();
            return computeVariant(name);
          },
          { owner: computedOwner },
        ) as ReadonlySignal<string | null>;
        variantCache.set(name, sig);
      }
      return sig;
    },
    setContext(next: FlagContext): void {
      contextSig.set({ ...contextSig.get(), ...next });
    },
    override(name: string, value: FlagValue): Cleanup {
      const all = overrides.get();
      const had = name in all;
      const prev = all[name];
      overrides.set({ ...all, [name]: value });
      let restored = false;
      return () => {
        if (restored) return;
        restored = true;
        const cur = overrides.get();
        const next: Record<string, FlagValue> = { ...cur };
        if (had) next[name] = prev as FlagValue;
        else delete next[name];
        overrides.set(next);
      };
    },
    async refresh(): Promise<void> {
      if (typeof opts.source !== 'function') return;
      try {
        const loaded = await opts.source(contextSig.get());
        data = { ...data, ...loaded };
        if (storage) storage.set(opts.storageKey, data);
        tick.set(tick.get() + 1);
      } catch (cause) {
        throw createReservedError('ZEN-2202', { cause });
      }
    },
    dispose(): void {
      disposeOwner(computedOwner);
      flagCache.clear();
      variantCache.clear();
      overrides.set({});
      if (timerHandle !== undefined) clearTimeout(timerHandle);
    },
  };

  // زمان‌بندی refresh دوره‌ای.
  let timerHandle: ReturnType<typeof setTimeout> | undefined;
  if (opts.refreshInterval > 0 && typeof opts.source === 'function') {
    const loop = (): void => {
      timerHandle = setTimeout(async () => {
        try {
          await client.refresh();
        } catch {
          /* refresh خطا را throw نمی‌کنیم تا زمان‌بند نایستد؛ مصرف‌کننده می‌تواند subscribe کند */
        }
        loop();
      }, opts.refreshInterval);
      if (typeof timerHandle === 'object' && timerHandle !== null && 'unref' in timerHandle) {
        (timerHandle as unknown as { unref: () => void }).unref();
      }
    };
    loop();
  }

  if (typeof Symbol !== 'undefined' && Symbol.dispose) {
    // #38: همان الگوی state/async.ts و auth-oauth/client.ts — بدون `any`.
    (client as unknown as Record<symbol, () => void>)[Symbol.dispose] = () => client.dispose();
  }
  return client;
}

/**
 * #168: پلاگین رسمی `app.use(flagsPlugin(options))`.
 *
 * @public
 */
export function flagsPlugin(options: FlagsOptions) {
  return {
    name: 'zenith:flags',
    install(app: { provide?: (key: string | symbol, value: unknown) => void }) {
      const flags = createFlags(options);
      app?.provide?.('zenith:flags', flags);
      return () => flags.dispose();
    },
  };
}
