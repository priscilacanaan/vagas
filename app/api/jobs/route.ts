import { seedJobs } from "@/content/data";
import { currentSession } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";
import { jobToRow, rowToJob, type JobRow } from "@/lib/server/jobs";
import { isPublic } from "@/lib/jobRules";
import type { Job } from "@/content/data";

const seedIds = new Set(seedJobs.map((j) => j.id));

/** Quem está logado no painel ou na área do recrutador. */
async function staff() {
  return (await currentSession("admin")) ?? (await currentSession("recrutador"));
}

/** Lista de vagas. Visitante recebe só as que estão no site; a equipe logada recebe todas com ?todas=1. */
export const GET = route(async (req) => {
  const all = req.nextUrl.searchParams.get("todas") === "1";
  if (all && !(await staff())) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  let q = db().from("jobs").select("*").order("created_at", { ascending: false });
  if (!all) q = q.eq("status", "aberta");
  const { data, error } = await q;
  if (error) throw error;
  const jobs = (data as JobRow[]).map(rowToJob);
  const now = Date.now();
  return json({ jobs: all ? jobs : jobs.filter((j) => isPublic(j, now)).map(({ recruiterEmail, stageBy, ...j }) => j) });
});

/** Cria ou atualiza uma vaga (painel ou área do recrutador). Vaga nova cadastrada à mão entra no kanban como "Nova", pausada. */
export const PUT = route(
  async (req) => {
    const s = await staff();
    if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
    const body = await readJson<Job>(req);
    const row = jobToRow(body);
    if ("error" in row) return json(row, 400);
    const { data: existing } = await db().from("jobs").select("id, created_at").eq("id", row.id).maybeSingle();
    const extra = existing
      ? { created_at: existing.created_at as string } // a data de inclusão nunca muda
      : seedIds.has(row.id)
        ? {}
        : { stage: "nova", stage_at: new Date().toISOString(), stage_by: s.name, status: "pausada" as const };
    const { data, error } = await db().from("jobs").upsert({ ...row, ...extra, updated_at: new Date().toISOString() }).select("*").single();
    if (error) throw error;
    return json({ job: rowToJob(data as JobRow) });
  },
  { write: true },
);

/** Exclui uma vaga: só Superadmin e Gestor. */
export const DELETE = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin", "Gestor"]);
    if (s instanceof Response) return s;
    const id = req.nextUrl.searchParams.get("id") ?? "";
    const { error } = await db().from("jobs").delete().eq("id", id);
    if (error) throw error;
    return json({ ok: true });
  },
  { write: true },
);
