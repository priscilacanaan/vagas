import "server-only";
import type { NextRequest } from "next/server";
import { clientIp, cookieName } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { TEAM_COOKIE } from "@/lib/teamDevice";

/** Rede de onde a equipe entrou no painel há até tantos dias não conta nas estatísticas. */
const TEAM_IP_DAYS = 30;

/** IPv4 inteiro; em IPv6, só o prefixo /64, porque cada aparelho da mesma casa tem um final diferente. */
export function networkOf(ip: string): string {
  const v = ip.trim().toLowerCase().replace(/^::ffff:(?=\d+\.)/, "");
  if (!v.includes(":")) return v;
  const [head, tail] = v.split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const groups = v.includes("::") ? [...start, ...Array(Math.max(0, 8 - start.length - end.length)).fill("0"), ...end] : start;
  return groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":");
}

/**
 * Acesso da própria equipe: aparelho que já entrou no painel (mesmo depois de sair)
 * ou mesma rede de um login recente. O IP do visitante só é comparado, nunca guardado.
 */
export async function isTeamAccess(req: NextRequest): Promise<boolean> {
  if ([TEAM_COOKIE, cookieName("admin"), cookieName("recrutador")].some((c) => req.cookies.has(c))) return true;
  const ip = await clientIp();
  if (!ip) return false;
  const since = new Date(Date.now() - TEAM_IP_DAYS * 86_400_000).toISOString();
  const { data, error } = await db().from("login_attempts").select("ip").eq("ok", true).gte("at", since).not("ip", "is", null).order("at", { ascending: false }).limit(1000);
  if (error) throw error;
  const network = networkOf(ip);
  return (data ?? []).some((r) => networkOf(r.ip as string) === network);
}
