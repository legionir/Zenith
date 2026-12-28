import type { Signal, ReadonlySignal } from '@zenith/state';

/**
 * Canonical session/configuration and legacy compatibility contracts; no engine imports.
 *
 * @public
 */
export interface AuthUser {
  /** The `id` property. */
  id: string | number;
  /** The `name` property. */
  name: string;
  /** The `email` property. */
  email: string;
  /** The `roles` property. */
  roles?: string[];
  /** The `permissions` property. */
  permissions?: string[];
  /** Additional indexed entries. */
  [key: string]: unknown;
}

/**
 * Represents the `AuthState` API type.
 *
 * @public
 */
export interface AuthState {
  /** کاربر فعلی (null اگر لاگین نکرده). */
  user: AuthUser | null;
  /** آیا در حال loading است؟ */
  loading: boolean;
  /** آیا لاگین کرده؟ */
  isAuthenticated: boolean;
  /** Access token. */
  token: string | null;
  /** Refresh token. */
  refreshToken: string | null;
  /** زمان انقضای token (timestamp). */
  tokenExpiry: number | null;
  /** پیام خطا. */
  error: string | null;
}

/**
 * Represents the `AuthConfig` API type.
 *
 * @public
 */
export interface AuthConfig {
  /** URL لاگین. */
  loginUrl: string;
  /** URL خروج. */
  logoutUrl?: string;
  /** URL refresh token. */
  refreshUrl?: string;
  /** URL دریافت کاربر فعلی. */
  meUrl?: string;
  /**
   * روش ذخیره token: 'localStorage' | 'sessionStorage' | 'cookie' | 'memory'.
   *
   * SEC FIX (v1.2.6): SEC-A8 — the default is now `'memory'` (was
   * `'localStorage'` before v1.0.1). Storing tokens in `localStorage` makes
   * them readable by any JavaScript running on the page, so a single XSS
   * vulnerability anywhere in your dependency tree is enough to leak the
   * user's full session. `'memory'` limits the blast radius to the current
   * tab and survives only as long as the page is open, which is the safest
   * default. If you need cross-tab persistence, prefer server-side
   * `Set-Cookie` with `HttpOnly; Secure; SameSite=Strict` and use
   * `tokenStorage: 'cookie'` here only for non-sensitive metadata.
   */
  tokenStorage?: 'localStorage' | 'sessionStorage' | 'cookie' | 'memory';
  /** Refresh using an explicit JSON token (legacy default) or a server-set HttpOnly cookie. */
  refreshMode?: 'token' | 'cookie';
  /** کلید ذخیره access token. */
  tokenKey?: string;
  /** کلید ذخیره refresh token. */
  refreshTokenKey?: string;
  /** آیا auto-refresh فعال باشد؟ */
  autoRefresh?: boolean;
  /** چند ثانیه قبل از expiry، refresh انجام شود. */
  refreshThreshold?: number;
  /** نام field در response که token در آن است. */
  tokenField?: string;
  /** نام field در response که refresh token در آن است. */
  refreshTokenField?: string;
  /** نام field در response که user در آن است. */
  userField?: string;
  /** نام field در response که expiry در آن است (ثانیه). */
  expiresInField?: string;
  /** Optional registration endpoint; empty disables registration. */
  registerUrl?: string;
  /** Versioned session-record key; persistence still requires an explicit storage choice/remember. */
  storageKey?: string;
  /** The `loginRedirect` property. */
  loginRedirect?: string;
  /** The `logoutRedirect` property. */
  logoutRedirect?: string;
  /** The `loginPath` property. */
  loginPath?: string;
  /** هدرهای اضافی. */
  headers?: Record<string, string>;
}

/**
 * Represents the `User` API type.
 *
 * @public
 */
export interface User {
  /** The `id` property. */
  id: string | number;
  /** The `name` property. */
  name: string;
  /** The `email` property. */
  email: string;
  /** The `roles` property. */
  roles: string[];
  /** The `permissions` property. */
  permissions: string[];
  /** Additional indexed entries. */
  [key: string]: unknown;
}

/**
 * Represents the `AuthTokens` API type.
 *
 * @public
 */
export interface AuthTokens {
  /** The `accessToken` property. */
  accessToken: string;
  /** The `refreshToken` property. */
  refreshToken?: string;
  /** The `expiresAt` property. */
  expiresAt?: number;
}

/**
 * Represents the `FunctionalAuthState` API type.
 *
 * @public
 */
export interface FunctionalAuthState {
  /** The `user` property. */
  user: Signal<User | null>;
  /** The `tokens` property. */
  tokens: Signal<AuthTokens | null>;
  /** The `isAuthenticated` property. */
  isAuthenticated: ReadonlySignal<boolean>;
  /** The `isLoading` property. */
  isLoading: Signal<boolean>;
  /** The `error` property. */
  error: Signal<string | null>;
  /** The `roles` property. */
  roles: ReadonlySignal<string[]>;
  /** The `permissions` property. */
  permissions: ReadonlySignal<string[]>;
}

/**
 * Represents the `LoginCredentials` API type.
 *
 * @public
 */
export interface LoginCredentials {
  /** The `email` property. */
  email: string;
  /** The `password` property. */
  password: string;
  /** The `remember` property. */
  remember?: boolean;
}

/**
 * Represents the `RegisterData` API type.
 *
 * @public
 */
export interface RegisterData {
  /** The `name` property. */
  name: string;
  /** The `email` property. */
  email: string;
  /** The `password` property. */
  password: string;
  /** Additional indexed entries. */
  [key: string]: unknown;
}

/**
 * Represents the `FunctionalAuthConfig` API type.
 *
 * @public
 */
export interface FunctionalAuthConfig {
  /** The `endpoints` property. */
  endpoints?: {
    login?: string;
    logout?: string;
    register?: string;
    refresh?: string;
    me?: string;
  };
  /** The `storageKey` property. */
  storageKey?: string;
  /** The `autoRefresh` property. */
  autoRefresh?: boolean;
  /** The `loginRedirect` property. */
  loginRedirect?: string;
  /** The `logoutRedirect` property. */
  logoutRedirect?: string;
  /** The `loginPath` property. */
  loginPath?: string;
}

/**
 * Represents the `RouteGuard` API type.
 *
 * @public
 */
export interface RouteGuard {
  /** The `requiresAuth` property. */
  requiresAuth?: boolean;
  /** The `roles` property. */
  roles?: string[];
  /** The `permissions` property. */
  permissions?: string[];
  /** The `canActivate` property. */
  canActivate?: () => boolean | Promise<boolean>;
  /** The `redirectTo` property. */
  redirectTo?: string;
}

/**
 * Represents the `AuthEvent` API type.
 *
 * @public
 */
export type AuthEvent = 'login' | 'logout' | 'token-refresh' | 'token-expired' | 'error';

/**
 * Represents the `AuthEventListener` API type.
 *
 * @public
 */
export type AuthEventListener = (event: AuthEvent, data?: unknown) => void;
