import { allPermissions, superadminOnly } from "@/content/admin";
import type { Job } from "@/content/data";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { jobToRow } from "@/lib/server/jobs";

// Importa o que estava guardado no navegador da Priscila (modo demonstração) para o banco.
// Uma seção por pedido, para caber no limite de tamanho da Vercel. Apertar de novo não duplica nada.

type Counts = { job: Record<string, { card: number; saida: number }>; ad: Record<string, number> };
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.min(Math.floor(v), 100_000) : 0);
const idOk = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9_-]{1,60}$/.test(v);
const stages = ["nova", "analise", "aprovada", "publicada", "arquivada"];

async function setting<T>(key: string, fallback: T): Promise<T> {
  const { data } = await db().from("site_settings").select("value").eq("key", key).maybeSingle();
  return (data?.value as T) ?? fallback;
}
const saveSetting = (key: string, value: unknown) => db().from("site_settings").upsert({ key, value, updated_at: new Date().toISOString() });

/** Insere N cliques de uma vez (em lotes). */
async function addClicks(rows: { target_type: string; target_id: string; kind: string }[]) {
  for (let i = 0; i < rows.length; i += 1000) {
    const { error } = await db().from("click_events").insert(rows.slice(i, i + 1000));
    if (error) throw error;
  }
}

export const POST = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin"]);
    if (s instanceof Response) return s;
    const { section, data } = await readJson<{ section: string; data: unknown }>(req);

    switch (section) {
      case "jobs": {
        const list = Array.isArray(data) ? (data as Job[]) : [];
        let ok = 0;
        for (const job of list.slice(0, 2000)) {
          const row = jobToRow(job);
          if ("error" in row) continue;
          const { data: existing } = await db().from("jobs").select("created_at").eq("id", row.id).maybeSingle();
          const stage = typeof job.stage === "string" && stages.includes(job.stage) ? { stage: job.stage, stage_at: job.stageAt ? new Date(job.stageAt).toISOString() : null, stage_by: job.stageBy ?? null } : {};
          const { error } = await db().from("jobs").upsert({ ...row, ...stage, ...(existing ? { created_at: existing.created_at } : {}), updated_at: new Date().toISOString() });
          if (!error) ok++;
        }
        return json({ imported: ok });
      }
      case "applications": {
        const list = Array.isArray(data) ? (data as Record<string, unknown>[]) : [];
        const rows = list
          .filter((a) => idOk(a.id) && typeof a.name === "string" && typeof a.phone === "string" && !String(a.id).startsWith("ex"))
          .slice(0, 5000)
          .map((a) => ({
            id: a.id as string,
            ticket: String(a.ticket ?? "#0000").slice(0, 10),
            job_id: null as string | null,
            job_code: String(a.jobCode ?? "").slice(0, 30),
            job_title: String(a.jobTitle ?? "").slice(0, 200),
            name: String(a.name).slice(0, 120),
            phone: String(a.phone).slice(0, 40),
            email: typeof a.email === "string" ? a.email.slice(0, 200) : null,
            resume_url: typeof a.resumeUrl === "string" && /^https?:\/\//i.test(a.resumeUrl) ? a.resumeUrl.slice(0, 1000) : null,
            message: typeof a.message === "string" ? a.message.slice(0, 2000) : null,
            source: ["site", "indicacao", "manual"].includes(a.source as string) ? (a.source as string) : "site",
            status: ["nova", "triagem", "entrevista", "proposta", "contratado"].includes(a.status as string) ? (a.status as string) : "nova",
            recruiter_email: typeof a.recruiterEmail === "string" ? a.recruiterEmail.slice(0, 200) : null,
            notes: typeof a.notes === "string" ? a.notes.slice(0, 5000) : null,
            history: Array.isArray(a.history) ? a.history.slice(0, 200) : [],
            created_at: new Date(n(a.createdAt) || Date.now()).toISOString(),
            archived_at: n(a.archivedAt) ? new Date(n(a.archivedAt)).toISOString() : null,
            _job: a.jobId,
          }));
        // Liga à vaga só se ela existir no banco.
        const { data: jobs } = await db().from("jobs").select("id");
        const ids = new Set((jobs ?? []).map((j) => j.id));
        const clean = rows.map(({ _job, ...r }) => ({ ...r, job_id: idOk(_job) && ids.has(_job) ? _job : null }));
        if (clean.length) {
          const { error } = await db().from("applications").upsert(clean, { onConflict: "id", ignoreDuplicates: true });
          if (error) throw error;
        }
        return json({ imported: clean.length });
      }
      case "ad": {
        const a = (data ?? {}) as Record<string, unknown>;
        const link = String(a.link ?? "").trim();
        const image = typeof a.image === "string" && /^data:image\/(webp|png|jpeg);base64,/.test(a.image) && a.image.length < 3_000_000 ? a.image : null;
        if (!idOk(a.id) || !/^https?:\/\/\S+$/i.test(link) || !["home", "lista", "vaga", "cartao", "blog", "rodape"].includes(a.position as string))
          return json({ imported: 0 });
        const date = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
        const { error } = await db().from("house_ads").upsert({
          id: a.id, advertiser: String(a.advertiser ?? "").slice(0, 120), text: String(a.text ?? "").slice(0, 300), link, image,
          position: a.position, active: Boolean(a.active), start_date: date(a.start), end_date: date(a.end),
        }, { onConflict: "id", ignoreDuplicates: true });
        if (error) throw error;
        return json({ imported: 1 });
      }
      case "clicks": {
        // Só soma a diferença entre o que o navegador contou e o que já foi importado antes.
        const input = (data ?? {}) as Partial<Counts>;
        const done = await setting<Counts>("imported_clicks", { job: {}, ad: {} });
        const { data: jobs } = await db().from("jobs").select("id");
        const { data: ads } = await db().from("house_ads").select("id");
        const jobIds = new Set((jobs ?? []).map((j) => j.id));
        const adIds = new Set((ads ?? []).map((j) => j.id));
        const rows: { target_type: string; target_id: string; kind: string }[] = [];
        for (const [id, c] of Object.entries(input.job ?? {})) {
          if (!jobIds.has(id)) continue;
          const prev = done.job[id] ?? { card: 0, saida: 0 };
          for (const kind of ["card", "saida"] as const) {
            const add = Math.max(0, n(c?.[kind]) - prev[kind]);
            for (let i = 0; i < add; i++) rows.push({ target_type: "job", target_id: id, kind });
            prev[kind] = Math.max(prev[kind], n(c?.[kind]));
          }
          done.job[id] = prev;
        }
        for (const [id, c] of Object.entries(input.ad ?? {})) {
          if (!adIds.has(id)) continue;
          const add = Math.max(0, n(c) - (done.ad[id] ?? 0));
          for (let i = 0; i < add; i++) rows.push({ target_type: "ad", target_id: id, kind: "anuncio" });
          done.ad[id] = Math.max(done.ad[id] ?? 0, n(c));
        }
        await addClicks(rows.slice(0, 200_000));
        await saveSetting("imported_clicks", done);
        return json({ imported: rows.length });
      }
      case "adsense": {
        const cur = await setting<{ publisherId: string }>("adsense", { publisherId: "" });
        const a = (data ?? {}) as { publisherId?: string; slots?: Record<string, string> };
        if (cur.publisherId || !/^ca-pub-\d{16}$/.test(a.publisherId ?? "")) return json({ imported: 0 });
        const slots = Object.fromEntries(Object.entries(a.slots ?? {}).filter(([k, v]) => ["home", "lista", "vaga", "cartao", "blog", "rodape"].includes(k) && /^\d{6,20}$/.test(v)));
        await saveSetting("adsense", { publisherId: a.publisherId, slots });
        return json({ imported: 1 });
      }
      case "permissions": {
        const { data: existing } = await db().from("role_permissions").select("role");
        if (existing?.length) return json({ imported: 0 });
        const input = (data ?? {}) as Record<string, string[]>;
        const rows = ["Gestor", "Recrutador"]
          .filter((r) => Array.isArray(input[r]))
          .map((r) => ({ role: r, permissions: input[r].filter((p) => (allPermissions as string[]).includes(p) && !(superadminOnly as string[]).includes(p)) }));
        if (rows.length) await db().from("role_permissions").upsert(rows);
        return json({ imported: rows.length });
      }
      default:
        return json({ error: "Seção desconhecida." }, 400);
    }
  },
  { write: true },
);
