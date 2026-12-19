import { currentSession } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, route } from "@/lib/server/http";
import { rowToJob, type JobRow } from "@/lib/server/jobs";

const stages = ["nova", "analise", "aprovada", "publicada", "arquivada"] as const;
type Stage = (typeof stages)[number];

/** Move a vaga no kanban. Só "Publicada" deixa a vaga aberta no site; as outras etapas deixam pausada. */
export const POST = route(
  async (req) => {
    const s = (await currentSession("recrutador")) ?? (await currentSession("admin"));
    if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
    const body = await readJson<{ id: string; stage: Stage }>(req);
    if (!stages.includes(body.stage as Stage)) return json({ error: "Etapa inválida." }, 400);
    const { data, error } = await db()
      .from("jobs")
      .update({ stage: body.stage, stage_at: new Date().toISOString(), stage_by: s.name, status: body.stage === "publicada" ? "aberta" : "pausada", updated_at: new Date().toISOString() })
      .eq("id", String(body.id ?? ""))
      .select("*")
      .maybeSingle();
    if (error) throw error;
    if (!data) return json({ error: "Vaga não encontrada." }, 404);
    return json({ job: rowToJob(data as JobRow) });
  },
  { write: true },
);
