"use client";

// Sessão do painel e da área do recrutador, guardada pelo servidor num cookie httpOnly.
// O navegador não vê o token: só pergunta ao servidor quem está logado.
export type Area = "admin" | "recrutador";
export type Session = { id: string; username: string; name: string; email: string; role: string; expiresAt: number };

let current: Session | null = null;

/** Última sessão lida do servidor nesta aba (para registrar quem fez cada ação). */
export const getSession = () => current;

async function post<T>(url: string, body: unknown): Promise<T & { error?: string }> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok && !data.error) data.error = "Erro no servidor. Tente de novo.";
  return data;
}

export async function loadSession(area: Area): Promise<Session | null> {
  try {
    const res = await fetch(`/api/auth/session?area=${area}`, { cache: "no-store", credentials: "same-origin" });
    current = res.ok ? ((await res.json()).session as Session | null) : null;
  } catch {
    current = null;
  }
  return current;
}

export async function signIn(area: Area, login: string, password: string): Promise<{ session: Session } | { error: string }> {
  const data = await post<{ session: Session }>("/api/auth/login", { area, login, password });
  if (data.error) return { error: data.error };
  current = data.session;
  return { session: data.session };
}

export async function signOut(area: Area) {
  await post("/api/auth/logout", { area }).catch(() => undefined);
  current = null;
}

export const firstAccess = (login: string, code: string, password: string) => post<{ ok: true }>("/api/auth/first-access", { login, code, password });

export const changePassword = (area: Area, current: string, next: string) => post<{ ok: true }>("/api/auth/password", { area, current, next });

export { post as postJson };
