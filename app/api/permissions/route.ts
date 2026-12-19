import { allPermissions, superadminOnly, type Permission, type Role } from "@/content/admin";
import { currentSession } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { rolePermissions } from "@/lib/server/permissions";

const roles: Role[] = ["Gestor", "Recrutador"];

export const GET = route(async () => {
  if (!((await currentSession("admin")) ?? (await currentSession("recrutador")))) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  return json({ permissions: await rolePermissions() });
});

/** Só o superadmin muda as permissões. Objeto vazio = volta ao padrão. */
export const PUT = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin"]);
    if (s instanceof Response) return s;
    const body = await readJson<{ permissions: Partial<Record<Role, Permission[]>> }>(req);
    const input = body.permissions ?? {};
    const rows = roles
      .filter((r) => Array.isArray(input[r]))
      .map((r) => ({ role: r, permissions: [...new Set(input[r]!.filter((p) => allPermissions.includes(p) && !superadminOnly.includes(p)))] }));
    const { error: delError } = await db().from("role_permissions").delete().in("role", roles.filter((r) => !rows.some((x) => x.role === r)));
    if (delError) throw delError;
    if (rows.length) {
      const { error } = await db().from("role_permissions").upsert(rows);
      if (error) throw error;
    }
    return json({ permissions: await rolePermissions() });
  },
  { write: true },
);
