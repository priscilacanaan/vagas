import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { DbNotConfigured } from "@/lib/server/db";
import { currentSession, type Area, type Role, type SessionUser } from "@/lib/server/auth";

export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Bloqueia gravações vindas de outro site (CSRF): o Origin tem de ser o próprio site. */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Envolve uma rota: erro de origem, banco não configurado e erro inesperado viram respostas claras. */
export function route(handler: (req: NextRequest) => Promise<Response>, opts: { write?: boolean } = {}) {
  return async (req: NextRequest) => {
    if (opts.write && !sameOrigin(req)) return json({ error: "Origem não permitida." }, 403);
    try {
      return await handler(req);
    } catch (e) {
      if (e instanceof DbNotConfigured) return json({ error: "O banco ainda não foi ligado ao site. Fale com a administração." }, 503);
      console.error(e);
      return json({ error: "Erro no servidor. Tente de novo." }, 500);
    }
  };
}

export async function requireSession(area: Area, roles?: Role[]): Promise<SessionUser | Response> {
  const s = await currentSession(area);
  if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  if (roles && !roles.includes(s.role)) return json({ error: "Sem permissão." }, 403);
  return s;
}

export async function readJson<T>(req: NextRequest): Promise<Partial<T>> {
  try {
    return (await req.json()) as Partial<T>;
  } catch {
    return {};
  }
}
