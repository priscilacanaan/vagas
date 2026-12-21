import { cookieName } from "@/lib/server/auth";
import { analyticsSources } from "@/lib/server/analytics";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { hasPermission } from "@/lib/server/permissions";
import { TRAFFIC_PERIODS, originOf, type SourceRow } from "@/lib/traffic";

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i;

/** Registra a origem de uma visita ao site público. Não guarda IP nem identifica a pessoa. */
export const POST = route(
  async (req) => {
    // Robôs e a própria equipe logada não contam como tráfego.
    const staff = req.cookies.has(cookieName("admin")) || req.cookies.has(cookieName("recrutador"));
    if (staff || BOTS.test(req.headers.get("user-agent") ?? "")) return json({ ok: false });
    const body = await readJson<{ search: string; referrer: string; path: string }>(req);
    const path = String(body.path ?? "").split(/[?#]/)[0].slice(0, 200);
    if (!path.startsWith("/")) return json({ error: "Visita inválida." }, 400);
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
    const origin = originOf(String(body.search ?? "").slice(0, 2000), String(body.referrer ?? "").slice(0, 2000), host);
    const { error } = await db().from("visits").insert({ ...origin, path });
    if (error) throw error;
    return json({ ok: true });
  },
  { write: true },
);

/** Visitas por origem no período, com o Google Analytics ao lado. Só quem vê os relatórios. */
export const GET = route(async (req) => {
  const s = await requireSession("admin");
  if (s instanceof Response) return s;
  if (!(await hasPermission(s.role, "relatorios"))) return json({ error: "Sem permissão." }, 403);
  const asked = Number(req.nextUrl.searchParams.get("days"));
  const days = TRAFFIC_PERIODS.includes(asked) ? asked : 30;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
  const [{ data, error }, analytics] = await Promise.all([db().rpc("visits_by_source", { since }), analyticsSources(days)]);
  if (error) throw error;
  const site = ((data ?? []) as SourceRow[]).map((r) => ({ ...r, visits: Number(r.visits) }));
  return json({ days, site, analytics });
});
