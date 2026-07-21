// Role and permission definitions — customize for your application
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

// Define your permissions here
export const PERMISSIONS = [] as const;

export type Permission = (typeof PERMISSIONS)[number];

// Map roles to their permissions
export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  [ROLES.ADMIN]: [],
  [ROLES.USER]: [],
};

export function isAdmin(user: { role?: string } | null): boolean {
  return user?.role === ROLES.ADMIN;
}

export function isAuthenticated(user: unknown): boolean {
  return user != null;
}
