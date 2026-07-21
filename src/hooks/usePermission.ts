import { useAuthStore } from '@/stores/auth';
import { ROLES, PERMISSIONS, ROLE_PERMISSIONS, isAdmin, isAuthenticated } from '@/constants/roles';
import type { Role, Permission } from '@/constants/roles';

export function usePermission(permission: Permission): boolean {
  const user = useAuthStore((s) => s.user);
  if (!user) return false;
  const role = user.role;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function usePermissions(permissions: Permission[]): Record<Permission, boolean> {
  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  const rolePerms = role ? (ROLE_PERMISSIONS[role] ?? []) : [];
  return Object.fromEntries(permissions.map((p) => [p, rolePerms.includes(p)])) as Record<
    Permission,
    boolean
  >;
}

export function useHasRole(role: Role): boolean {
  const user = useAuthStore((s) => s.user);
  return user?.role === role;
}

export function usePermissionLegacy() {
  const user = useAuthStore((s) => s.user);
  return {
    user,
    authenticated: isAuthenticated(user),
    admin: isAdmin(user),
    hasRole: (role: string) => user?.role === role,
    can: (role: string) => user?.role === role,
    ROLES,
    PERMISSIONS,
  };
}
