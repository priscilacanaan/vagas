import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { hasPermission } from "@/lib/server/permissions";

const positions = ["home", "lista", "vaga", "cartao", "blog", "rodape"];

type AdRow = {
  id: string; advertiser: string; text: string; link: string; image: string | null; position: string;
  active: boolean; start_date: string | null; end_date: string | null;
};
type HouseAd = {
  id: string; advertiser: string; text: string; link: string; image?: string; position: string;
  active: boolean; start?: string; end?: string; clicks: number;
};

async function list(): Promise<HouseAd[]> {
  const [{ data, error }, { data: totals, error: e2 }] = await Promise.all([
    db().from("house_ads").select("*").order("created_at"),
    db().from("click_totals").select("target_id, anuncio").eq("target_type", "ad"),
  ]);
  if (error) throw error;
  if (e2) throw e2;
  const clicks = new Map((totals ?? []).map((t) => [t.target_id as string, Number(t.anuncio)]));
  return (data as AdRow[]).map((r) => ({
    id: r.id,
    advertiser: r.advertiser,
    text: r.text,
    link: r.link,
    ...(r.image ? { image: r.image } : {}),
    position: r.position,
    active: r.active,
    ...(r.start_date ? { start: r.start_date } : {}),
    ...(r.end_date ? { end: r.end_date } : {}),
    clicks: clicks.get(r.id) ?? 0,
  }));
}

/** Público: o site mostra os banners vendidos. */
export const GET = route(async () => json({ ads: await list() }));

const date = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

/** Grava a lista inteira de banners (o painel edita a lista toda de uma vez). */
export const PUT = route(
  async (req) => {
    const s = await requireSession("admin");
    if (s instanceof Response) return s;
    if (!(await hasPermission(s.role, "publicidade"))) return json({ error: "Sem permissão." }, 403);
    const body = await readJson<{ ads: HouseAd[] }>(req);
    if (!Array.isArray(body.ads) || body.ads.length > 200) return json({ error: "Lista de anúncios inválida." }, 400);
    const rows = [];
    for (const a of body.ads) {
      const id = String(a.id ?? "");
      const link = String(a.link ?? "").trim();
      if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) return json({ error: "Id de anúncio inválido." }, 400);
      if (!/^https?:\/\/\S+$/i.test(link)) return json({ error: "O link do anúncio precisa começar com http:// ou https://." }, 400);
      if (!positions.includes(a.position)) return json({ error: "Posição de anúncio inválida." }, 400);
      const image = typeof a.image === "string" && a.image ? a.image : null;
      if (image && (!/^data:image\/(webp|png|jpeg);base64,/.test(image) || image.length > 3_000_000)) return json({ error: "Imagem inválida ou grande demais." }, 400);
      rows.push({
        id,
        advertiser: String(a.advertiser ?? "").trim().slice(0, 120),
        text: String(a.text ?? "").trim().slice(0, 300),
        link,
        image,
        position: a.position,
        active: Boolean(a.active),
        start_date: date(a.start),
        end_date: date(a.end),
      });
    }
    const ids = rows.map((r) => r.id);
    const del = db().from("house_ads").delete();
    const { error: delError } = ids.length ? await del.not("id", "in", `(${ids.map((i) => `"${i}"`).join(",")})`) : await del.neq("id", "");
    if (delError) throw delError;
    if (rows.length) {
      const { error } = await db().from("house_ads").upsert(rows);
      if (error) throw error;
    }
    return json({ ads: await list() });
  },
  { write: true },
);
