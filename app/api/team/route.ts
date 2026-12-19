import { issueSetupCode, type Role } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";

// Equipe do painel: só o Superadmin lista, cria e ativa/desativa contas.
const roles: Role[] = ["Superadmin", "Gestor", "Recrutador"];

export const GET = route(async () => {
  const s = await requireSession("admin", ["Superadmin"]);
  if (s instanceof Response) return s;
  const { data, error } = await db().from("users").select("id, username, email, name, role, active, password_hash, created_at").order("created_at");
  if (error) throw error;
  const users = (data ?? []).map(({ password_hash, ...u }) => ({ ...u, hasPassword: Boolean(password_hash) }));
  return json({ users });
});

export const POST = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin"]);
    if (s instanceof Response) return s;
    const body = await readJson<{ name: string; username: string; email: string; role: Role }>(req);
    const name = String(body.name ?? "").trim().slice(0, 120);
    const username = String(body.username ?? "").trim().toLowerCase();
    const email = String(body.email ?? "").trim().toLowerCase() || null;
    const role = roles.includes(body.role as Role) ? (body.role as Role) : null;
    if (!name || !role || !/^[a-z0-9._-]{3,40}$/.test(username)) return json({ error: "Informe nome, perfil e um login de 3 a 40 letras minúsculas, números, ponto, hífen ou _." }, 400);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "E-mail inválido." }, 400);
    const { data, error } = await db().from("users").insert({ name, username, email, role }).select("id").single();
    if (error) return json({ error: error.code === "23505" ? "Já existe uma conta com este login ou e-mail." : "Não foi possível criar a conta." }, 400);
    const { code, expiresAt } = await issueSetupCode(data.id);
    return json({ id: data.id, code, expiresAt });
  },
  { write: true },
);

export const PATCH = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin"]);
    if (s instanceof Response) return s;
    const body = await readJson<{ id: string; active: boolean }>(req);
    if (!body.id || typeof body.active !== "boolean") return json({ error: "Pedido inválido." }, 400);
    if (body.id === s.id) return json({ error: "Você não pode desativar a sua própria conta." }, 400);
    const { error } = await db().from("users").update({ active: body.active }).eq("id", body.id);
    if (error) throw error;
    if (!body.active) await db().from("sessions").delete().eq("user_id", body.id);
    return json({ ok: true });
  },
  { write: true },
);
