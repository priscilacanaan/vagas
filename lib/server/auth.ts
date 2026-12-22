import "server-only";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/server/db";
import { hashPassword, normalizeCode, passwordProblem, randomToken, setupCode, sha256, verifyPassword } from "@/lib/server/password";
import { TEAM_COOKIE } from "@/lib/teamDevice";

export type Area = "admin" | "recrutador";
export type Role = "Superadmin" | "Gestor" | "Recrutador";
export type SessionUser = { id: string; username: string; name: string; email: string; role: Role; expiresAt: number };

const SESSION_HOURS = 8;
const MAX_FAILS = 5;
const LOCK_MINUTES = 15;
const SETUP_CODE_HOURS = 48;

/** Cookie de cada área: as duas sessões são separadas, como antes. */
export const cookieName = (area: Area) => (area === "admin" ? "vr_admin" : "vr_recrutador");

/** Perfis que entram em cada área. */
const allowedRoles: Record<Area, Role[]> = {
  admin: ["Superadmin", "Gestor", "Recrutador"],
  recrutador: ["Superadmin", "Gestor", "Recrutador"],
};

type UserRow = { id: string; username: string; email: string | null; name: string; role: Role; active: boolean; password_hash: string | null };

const toSession = (u: UserRow, expiresAt: number): SessionUser => ({
  id: u.id,
  username: u.username,
  name: u.name,
  email: u.email ?? u.username,
  role: u.role,
  expiresAt,
});

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

async function findUser(login: string): Promise<UserRow | null> {
  const value = login.trim().toLowerCase();
  if (!value) return null;
  const column = value.includes("@") ? "email" : "username";
  const { data, error } = await db().from("users").select("id, username, email, name, role, active, password_hash").eq(column, value).maybeSingle();
  if (error) throw error;
  return data as UserRow | null;
}

async function recentFails(login: string): Promise<number> {
  const since = new Date(Date.now() - LOCK_MINUTES * 60_000).toISOString();
  const { data, error } = await db().from("login_attempts").select("ok").eq("username", login).gte("at", since).order("at", { ascending: false }).limit(MAX_FAILS);
  if (error) throw error;
  let fails = 0;
  for (const row of data ?? []) {
    if (row.ok) break;
    fails++;
  }
  return fails;
}

/** Lembra que este aparelho é da equipe (continua valendo depois de sair do painel). */
export async function markTeamDevice() {
  (await cookies()).set(TEAM_COOKIE, "1", {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 400 * 86_400, // o máximo que os navegadores aceitam; renova a cada acesso ao painel
  });
}

async function startSession(user: UserRow, area: Area): Promise<SessionUser> {
  const token = randomToken();
  const expires = Date.now() + SESSION_HOURS * 3_600_000;
  const h = await headers();
  const { error } = await db().from("sessions").insert({
    user_id: user.id,
    token_hash: sha256(token),
    area,
    expires_at: new Date(expires).toISOString(),
    user_agent: h.get("user-agent")?.slice(0, 300) ?? null,
  });
  if (error) throw error;
  (await cookies()).set(cookieName(area), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
  await markTeamDevice();
  return toSession(user, expires);
}

const GENERIC_ERROR = "Login ou senha incorretos.";

export async function login(loginValue: string, password: string, area: Area): Promise<{ session: SessionUser } | { error: string; status: number }> {
  const key = loginValue.trim().toLowerCase().slice(0, 120);
  if (!key || !password) return { error: GENERIC_ERROR, status: 400 };
  if ((await recentFails(key)) >= MAX_FAILS) return { error: `Muitas tentativas. Espere ${LOCK_MINUTES} minutos e tente de novo.`, status: 429 };

  const user = await findUser(key);
  // Sempre calcula um hash, mesmo sem usuário, para a resposta levar o mesmo tempo.
  const ok = await verifyPassword(password, user?.password_hash ?? "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
  await db().from("login_attempts").insert({ username: key, ip: await clientIp(), ok: Boolean(user && ok) });

  if (!user || !ok) {
    if (user && !user.password_hash) return { error: "Esta conta ainda não tem senha. Use o código de primeiro acesso.", status: 401 };
    return { error: GENERIC_ERROR, status: 401 };
  }
  if (!user.active) return { error: "Este acesso está desativado.", status: 403 };
  if (!allowedRoles[area].includes(user.role)) return { error: "Este acesso não tem permissão para esta área.", status: 403 };
  return { session: await startSession(user, area) };
}

/** Sessão válida da área, lida do cookie httpOnly. */
export async function currentSession(area: Area): Promise<SessionUser | null> {
  const token = (await cookies()).get(cookieName(area))?.value;
  if (!token) return null;
  const { data, error } = await db()
    .from("sessions")
    .select("expires_at, area, users!inner(id, username, email, name, role, active, password_hash)")
    .eq("token_hash", sha256(token))
    .maybeSingle();
  if (error) throw error;
  if (!data || data.area !== area) return null;
  const expiresAt = new Date(data.expires_at as string).getTime();
  const user = data.users as unknown as UserRow;
  if (expiresAt <= Date.now() || !user.active) return null;
  return toSession(user, expiresAt);
}

export async function logout(area: Area) {
  const jar = await cookies();
  const token = jar.get(cookieName(area))?.value;
  if (token) await db().from("sessions").delete().eq("token_hash", sha256(token));
  jar.delete(cookieName(area));
}

/** Gera um código de primeiro acesso (uso único, 48 h) e invalida os anteriores da mesma pessoa. */
export async function issueSetupCode(userId: string): Promise<{ code: string; expiresAt: number }> {
  const code = setupCode();
  const expiresAt = Date.now() + SETUP_CODE_HOURS * 3_600_000;
  await db().from("setup_codes").update({ used_at: new Date().toISOString() }).eq("user_id", userId).is("used_at", null);
  const { error } = await db().from("setup_codes").insert({ user_id: userId, code_hash: sha256(normalizeCode(code)), expires_at: new Date(expiresAt).toISOString() });
  if (error) throw error;
  return { code, expiresAt };
}

/** Primeiro acesso (ou nova senha): confere o código e grava a senha escolhida. */
export async function redeemSetupCode(loginValue: string, code: string, password: string): Promise<{ ok: true } | { error: string; status: number }> {
  const problem = passwordProblem(password);
  if (problem) return { error: problem, status: 400 };
  const key = `setup:${loginValue.trim().toLowerCase().slice(0, 120)}`;
  if ((await recentFails(key)) >= MAX_FAILS) return { error: `Muitas tentativas. Espere ${LOCK_MINUTES} minutos e tente de novo.`, status: 429 };

  const user = await findUser(loginValue);
  const invalid = { error: "Login ou código inválido, ou o código venceu.", status: 400 } as const;
  const { data: row } = user
    ? await db().from("setup_codes").select("id, expires_at, used_at").eq("user_id", user.id).eq("code_hash", sha256(normalizeCode(code))).maybeSingle()
    : { data: null };
  const valid = Boolean(user?.active && row && !row.used_at && new Date(row.expires_at as string).getTime() > Date.now());
  await db().from("login_attempts").insert({ username: key, ip: await clientIp(), ok: valid });
  if (!user || !row || !valid) return invalid;

  // Marca o código como usado antes de trocar a senha (só funciona uma vez, mesmo com dois envios juntos).
  const { data: used } = await db().from("setup_codes").update({ used_at: new Date().toISOString() }).eq("id", row.id).is("used_at", null).select("id");
  if (!used?.length) return invalid;
  const { error } = await db().from("users").update({ password_hash: await hashPassword(password), password_changed_at: new Date().toISOString() }).eq("id", user.id);
  if (error) throw error;
  // Senha nova derruba as sessões antigas.
  await db().from("sessions").delete().eq("user_id", user.id);
  return { ok: true };
}

/** Troca de senha de quem está logado (pede a senha atual). */
export async function changePassword(userId: string, current: string, next: string): Promise<{ ok: true } | { error: string; status: number }> {
  const problem = passwordProblem(next);
  if (problem) return { error: problem, status: 400 };
  const { data } = await db().from("users").select("password_hash").eq("id", userId).single();
  if (!(await verifyPassword(current, data?.password_hash))) return { error: "A senha atual não confere.", status: 400 };
  await db().from("users").update({ password_hash: await hashPassword(next), password_changed_at: new Date().toISOString() }).eq("id", userId);
  return { ok: true };
}
