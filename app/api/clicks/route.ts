import { currentSession } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, route } from "@/lib/server/http";
import { isTeamAccess } from "@/lib/server/team";

/** Registra um clique (card da vaga, botão de candidatura ou anúncio). Qualquer visitante, menos a própria equipe. */
export const POST = route(
  async (req) => {
    const body = await readJson<{ type: string; id: string; kind: string }>(req);
    const type = body.type === "ad" ? "ad" : body.type === "job" ? "job" : null;
    const kind = type === "ad" ? "anuncio" : body.kind === "card" || body.kind === "saida" ? body.kind : null;
    const id = String(body.id ?? "");
    if (!type || !kind || !/^[A-Za-z0-9_-]{1,60}$/.test(id)) return json({ error: "Clique inválido." }, 400);
    if (await isTeamAccess(req)) return json({ ok: false });
    const { data } = await db().from(type === "ad" ? "house_ads" : "jobs").select("id").eq("id", id).maybeSingle();
    if (!data) return json({ ok: false }, 404);
    const { error } = await db().from("click_events").insert({ target_type: type, target_id: id, kind });
    if (error) throw error;
    return json({ ok: true });
  },
  { write: true },
);

/** Totais por vaga, para o painel e a área do recrutador. */
export const GET = route(async () => {
  if (!((await currentSession("admin")) ?? (await currentSession("recrutador")))) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  const { data, error } = await db().from("click_totals").select("target_id, card, saida, ultimo").eq("target_type", "job");
  if (error) throw error;
  const clicks = Object.fromEntries(
    (data ?? []).map((r) => [r.target_id, { card: Number(r.card), saida: Number(r.saida), ultimo: r.ultimo ? new Date(r.ultimo).getTime() : undefined }]),
  );
  return json({ clicks });
});
