import "server-only";
import { defaultRolePermissions, superadminOnly, type Permission, type Role } from "@/content/admin";
import { db } from "@/lib/server/db";

/** Permissões de cada perfil, com as personalizações gravadas no banco. */
export async function rolePermissions(): Promise<Partial<Record<Role, Permission[]>>> {
  const { data, error } = await db().from("role_permissions").select("role, permissions");
  if (error) throw error;
  return Object.fromEntries((data ?? []).map((r) => [r.role, r.permissions])) as Partial<Record<Role, Permission[]>>;
}

export async function hasPermission(role: string, permission: Permission): Promise<boolean> {
  if (role === "Superadmin") return true;
  if (!(role in defaultRolePermissions) || superadminOnly.includes(permission)) return false;
  const custom = await rolePermissions();
  return (custom[role as Role] ?? defaultRolePermissions[role as Role]).includes(permission);
}
