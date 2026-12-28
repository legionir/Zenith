// packages/auth-oauth/src/types.ts
//
// OAuth client shapes. Pure declarations — no runtime imports, so type-only
// consumers never pull fetch/crypto/DOM-touching code into their graph.
import type { Disposable } from '@zenith/shared';
import type { ReadonlySignal, Signal } from '@zenith/state';
import type { JwtClaims } from './jwt';

/**
 * Represents the `OAuthStatus` API type.
 *
 * @public
 */
export type OAuthStatus = 'idle' | 'awaiting-redirect' | 'authenticated' | 'error';

/**
 * Represents the `OAuthUser` API type.
 *
 * @public
 */
export interface OAuthUser {
  /** The `sub` property. */
  sub: string;
  /** The `name` property. */
  name?: string;
  /** The `email` property. */
  email?: string;
  /** Additional indexed entries. */
  [claim: string]: unknown;
}

/**
 * Represents the `OAuthTokens` API type.
 *
 * @public
 */
export interface OAuthTokens {
  /** The `accessToken` property. */
  accessToken: string;
  /** The `refreshToken` property. */
  refreshToken?: string;
  /** The `idToken` property. */
  idToken?: string;
  /** The `expiresAt` property. */
  expiresAt?: number;
  /** The `tokenType` property. */
  tokenType: string;
  /** The `scope` property. */
  scope?: string;
}

/**
 * Represents the `OAuthClientOptions` API type.
 *
 * @public
 */
export interface OAuthClientOptions {
  /** The `issuer` property. */
  issuer?: string;
  /** The `authorizationEndpoint` property. */
  authorizationEndpoint?: string;
  /** The `tokenEndpoint` property. */
  tokenEndpoint?: string;
  /** The `jwksUri` property. */
  jwksUri?: string;
  /** The `endSessionEndpoint` property. */
  endSessionEndpoint?: string;
  /** The `clientId` property. */
  clientId: string;
  /** The `redirectUri` property. */
  redirectUri: string;
  /** The `scopes` property. */
  scopes?: string[];
  /** The `pkce` property. */
  pkce?: boolean;
  /** The `responseType` property. */
  responseType?: string;
  /** storage فقط برای state نگهداری می‌شود؛ token هرگز در آن ذخیره نمی‌شود. */
  silentRenew?: boolean;
  /** The `renewBefore` property. */
  renewBefore?: number;
  /** The `stateTtl` property. */
  stateTtl?: number;
  /** The `clockSkew` property. */
  clockSkew?: number;
  /** The `extraParams` property. */
  extraParams?: Record<string, string>;
  /** The `fetchImpl` property. */
  fetchImpl?: typeof fetch;
}

/**
 * Represents the `OAuthClient` API type.
 *
 * @public
 */
export interface OAuthClient extends Disposable {
  /** The `user` property. */
  readonly user: ReadonlySignal<OAuthUser | null>;
  /** The `status` property. */
  readonly status: Signal<OAuthStatus>;
  /** The `idTokenClaims` property. */
  readonly idTokenClaims: ReadonlySignal<JwtClaims | null>;
  /** Handles the `login` operation. */
  login(opts?: {
    provider?: string;
    scopes?: string[];
    prompt?: string;
    loginHint?: string;
  }): Promise<string>;
  /** Handles the `handleCallback` operation. */
  handleCallback(url?: string): Promise<OAuthTokens>;
  /** Handles the `logout` operation. */
  logout(opts?: { federated?: boolean }): void;
  /** Handles the `refresh` operation. */
  refresh(): Promise<OAuthTokens>;
  /** Handles the `getAccessToken` operation. */
  getAccessToken(): string | null;
  /** Handles the `dispose` operation. */
  dispose(): void;
}

/**
 * #53 / #162: پیش‌فرض‌های منجمد OAuth client.
 * @default \{ scopes: ['openid','profile','email'], pkce: true, responseType: 'code', silentRenew: true, renewBefore: 60_000, stateTtl: 600_000, clockSkew: 60 \}
 * @since 1.4.0
 *
 * @public
 */
export const DEFAULTS = /* @__PURE__ */ Object.freeze({
  scopes: Object.freeze(['openid', 'profile', 'email']),
  pkce: true,
  responseType: 'code',
  silentRenew: true,
  renewBefore: 60_000,
  stateTtl: 600_000,
  clockSkew: 60,
});

/** Represents the `PendingState` API type. */
export interface PendingState {
  /** The `state` property. */
  state: string;
  /** The `nonce` property. */
  nonce: string;
  /** The `codeVerifier` property. */
  codeVerifier?: string;
  /** The `createdAt` property. */
  createdAt: number;
}

/** Represents the `PendingStore` API type. */
export interface PendingStore {
  /** The `pending` property. */
  pending: Map<string, PendingState>;
}

/**
 * Represents the `DiscoveryDoc` API type.
 *
 * @public
 */
export interface DiscoveryDoc {
  /** The `authorization_endpoint` property. */
  authorization_endpoint: string;
  /** The `token_endpoint` property. */
  token_endpoint: string;
  /** The `jwks_uri` property. */
  jwks_uri: string;
  /** The `end_session_endpoint` property. */
  end_session_endpoint?: string;
  /** The `issuer` property. */
  issuer?: string;
}
