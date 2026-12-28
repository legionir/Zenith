import * as standalone from '@zenith/auth';
import { installLegacyAuthOwnerBridge } from './auth-owner';

let installed = false;
function ensureOwner(): void {
  if (installed) return;
  installLegacyAuthOwnerBridge();
  installed = true;
}

/** Pure wrapper creation; ownership is attached only when the API is invoked. */
function owned<A extends unknown[], R>(operation: (...args: A) => R): (...args: A) => R {
  return (...args) => {
    ensureOwner();
    return operation(...args);
  };
}

/**
 * The `configureAuth` constant.
 *
 * @public
 */
export const configureAuth = /* @__PURE__ */ owned(standalone.configureAuth);
/**
 * The `initAuth` constant.
 *
 * @public
 */
export const initAuth = /* @__PURE__ */ owned(standalone.initAuth);
/**
 * The `login` constant.
 *
 * @public
 */
export const login = /* @__PURE__ */ owned(standalone.login);
/**
 * The `logout` constant.
 *
 * @public
 */
export const logout = /* @__PURE__ */ owned(standalone.logout);
/**
 * The `register` constant.
 *
 * @public
 */
export const register = /* @__PURE__ */ owned(standalone.register);
/**
 * The `refreshToken` constant.
 *
 * @public
 */
export const refreshToken = /* @__PURE__ */ owned(standalone.refreshToken);
/**
 * The `fetchCurrentUser` constant.
 *
 * @public
 */
export const fetchCurrentUser = /* @__PURE__ */ owned(standalone.fetchCurrentUser);
/**
 * The `hasRole` constant.
 *
 * @public
 */
export const hasRole = /* @__PURE__ */ owned(standalone.hasRole);
/**
 * The `hasAnyRole` constant.
 *
 * @public
 */
export const hasAnyRole = /* @__PURE__ */ owned(standalone.hasAnyRole);
/**
 * The `hasAllRoles` constant.
 *
 * @public
 */
export const hasAllRoles = /* @__PURE__ */ owned(standalone.hasAllRoles);
/**
 * The `hasPermission` constant.
 *
 * @public
 */
export const hasPermission = /* @__PURE__ */ owned(standalone.hasPermission);
/**
 * The `hasAnyPermission` constant.
 *
 * @public
 */
export const hasAnyPermission = /* @__PURE__ */ owned(standalone.hasAnyPermission);
/**
 * The `canActivateRoute` constant.
 *
 * @public
 */
export const canActivateRoute = /* @__PURE__ */ owned(standalone.canActivateRoute);

/**
 * Legacy runtime facade; state getters also opt into the default-App owner.
 *
 * @public
 */
export const auth: typeof standalone.auth = {
  get user() {
    ensureOwner();
    return standalone.auth.user;
  },
  get tokens() {
    ensureOwner();
    return standalone.auth.tokens;
  },
  get isLoading() {
    ensureOwner();
    return standalone.auth.isLoading;
  },
  get error() {
    ensureOwner();
    return standalone.auth.error;
  },
  get isAuthenticated() {
    ensureOwner();
    return standalone.auth.isAuthenticated;
  },
  get roles() {
    ensureOwner();
    return standalone.auth.roles;
  },
  get permissions() {
    ensureOwner();
    return standalone.auth.permissions;
  },
  login,
  logout,
  register,
  refreshToken,
  fetchUser: fetchCurrentUser,
  hasRole,
  hasAnyRole,
  hasAllRoles,
  hasPermission,
  hasAnyPermission,
  canActivateRoute,
  configure: configureAuth,
  init: initAuth,
};

/** @public */
export type {
  User,
  AuthTokens,
  FunctionalAuthState,
  LoginCredentials,
  RegisterData,
  FunctionalAuthConfig,
  RouteGuard,
} from '@zenith/auth';
