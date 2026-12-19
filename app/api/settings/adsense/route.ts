import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { hasPermission } from "@/lib/server/permissions";

type AdSense = { publisherId: string; slots: Record<string, string> };
const positions = ["home", "lista", "vaga", "cartao", "blog", "rodape"];
const empty: AdSense = { publisherId: "", slots: {} };

async function read(): Promise<AdSense> {
  const { data, error } = await db().from("site_settings").select("value").eq("key", "adsense").maybeSingle();
  if (error) throw error;
  return (data?.value as AdSense) ?? empty;
}

/** Público: o site precisa do ID do editor e dos blocos para mostrar os anúncios. */
export const GET = route(async () => json({ adsense: await read() }));

export const PUT = route(
  async (req) => {
    const s = await requireSession("admin");
    if (s instanceof Response) return s;
    if (!(await hasPermission(s.role, "publicidade"))) return json({ error: "Sem permissão." }, 403);
    const body = await readJson<{ adsense: AdSense }>(req);
    const publisherId = String(body.adsense?.publisherId ?? "").trim();
    if (publisherId && !/^ca-pub-\d{16}$/.test(publisherId)) return json({ error: "ID do editor inválido (ca-pub- e 16 números)." }, 400);
    const slots: Record<string, string> = {};
    for (const p of positions) {
      const v = String(body.adsense?.slots?.[p] ?? "").trim();
      if (v && !/^\d{6,20}$/.test(v)) return json({ error: `Bloco inválido em ${p}.` }, 400);
      if (v) slots[p] = v;
    }
    const value = { publisherId, slots };
    const { error } = await db().from("site_settings").upsert({ key: "adsense", value, updated_at: new Date().toISOString() });
    if (error) throw error;
    return json({ adsense: value });
  },
  { write: true },
);
