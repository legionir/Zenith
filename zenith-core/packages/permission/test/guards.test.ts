// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createGuard,
  createPermissionManager,
  clearPermissionManagers,
  getPermissionManager,
  hasPermissionManager,
  listPermissionManagers,
  registerPermissionManager,
  requirePermission,
  requireRole,
  unregisterPermissionManager,
} from '../src/index';

describe('@zenith/permission guards and registry', () => {
  beforeEach(() => {
    clearPermissionManagers();
  });

  it('denies requirePermission/requireRole without a manager and checks access with one', () => {
    expect(requirePermission('posts:read')('a', 'b')).toBe('/unauthorized');
    expect(requireRole('admin', '/login')('a', 'b')).toBe('/login');

    const manager = createPermissionManager();
    manager.setUserAccess(['editor'], ['posts:read']);
    expect(requirePermission('posts:read')('a', 'b')).toBe(true);
    expect(requirePermission('posts:delete', '/denied')('a', 'b')).toBe('/denied');
    expect(requireRole('editor')('a', 'b')).toBe(true);
    expect(requireRole('admin')('a', 'b')).toBe('/unauthorized');
  });

  it('fails closed by default in createGuard and honors failOpen plus role/permission types', () => {
    expect(createGuard('posts:read')()).toBe(false);
    expect(createGuard('posts:read', { failOpen: true })()).toBe(true);

    const manager = createPermissionManager();
    manager.setUserAccess(['editor'], ['posts:read']);
    expect(createGuard('posts:read')()).toBe(true);
    expect(createGuard('posts:write')()).toBe(false);
    expect(createGuard('editor', { type: 'role' })()).toBe(true);
    expect(createGuard('admin', { type: 'role' })()).toBe(false);

    vi.spyOn(manager, 'checkPermission').mockImplementation(() => {
      throw new Error('broken policy');
    });
    expect(createGuard('posts:read')()).toBe(false);
    expect(createGuard('posts:read', { failOpen: true })()).toBe(false);
  });

  it('supports named registry managers with registration and cleanup', () => {
    const manager = createPermissionManager('scoped', { superAdminRole: 'root' });
    expect(getPermissionManager('scoped')).toBe(manager);
    expect(hasPermissionManager('scoped')).toBe(true);
    expect(listPermissionManagers()).toContain('scoped');

    manager.setUserAccess(['root'], []);
    expect(manager.hasRole('anything')).toBe(true);
    expect(manager.can('anything')).toBe(true);

    expect(unregisterPermissionManager('scoped')).toBe(true);
    expect(unregisterPermissionManager('scoped')).toBe(false);
    expect(hasPermissionManager('scoped')).toBe(false);
    expect(getPermissionManager('scoped')).toBeUndefined();

    const cleanup = registerPermissionManager('extra', manager);
    expect(getPermissionManager('extra')).toBe(manager);
    cleanup();
    cleanup();
    expect(hasPermissionManager('extra')).toBe(false);
  });
});
