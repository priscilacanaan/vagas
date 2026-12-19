import { currentSession, type SessionUser } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, route } from "@/lib/server/http";

type Stage = "nova" | "triagem" | "entrevista" | "proposta" | "contratado";
const stageNames: Record<Stage, string> = { nova: "Nova", triagem: "Triagem", entrevista: "Entrevista", proposta: "Proposta", contratado: "Contratado" };
type History = { at: number; by: string; text: string; stage?: Stage };

type Row = {
  id: string; ticket: string; job_id: string | null; job_code: string; job_title: string; name: string; phone: string;
  email: string | null; resume_url: string | null; message: string | null; source: "site" | "indicacao" | "manual";
  status: Stage; recruiter_email: string | null; notes: string | null; history: History[]; created_at: string; archived_at: string | null;
};

const toApp = (r: Row) => ({
  id: r.id,
  ticket: r.ticket,
  jobId: r.job_id ?? "",
  jobCode: r.job_code,
  jobTitle: r.job_title,
  name: r.name,
  phone: r.phone,
  ...(r.email ? { email: r.email } : {}),
  ...(r.resume_url ? { resumeUrl: r.resume_url } : {}),
  ...(r.message ? { message: r.message } : {}),
  source: r.source,
  status: r.status,
  ...(r.recruiter_email ? { recruiterEmail: r.recruiter_email } : {}),
  ...(r.notes ? { notes: r.notes } : {}),
  history: r.history,
  createdAt: new Date(r.created_at).getTime(),
  ...(r.archived_at ? { archivedAt: new Date(r.archived_at).getTime() } : {}),
});

const staff = async (): Promise<SessionUser | null> => (await currentSession("admin")) ?? (await currentSession("recrutador"));
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function notify(to: string | null | undefined, message: string) {
  if (to) await db().from("notices").insert({ to_email: to, text: message });
}

async function nextTicket(): Promise<string> {
  const { data } = await db().from("applications").select("ticket").order("created_at", { ascending: false }).limit(200);
  const max = (data ?? []).reduce((m, r) => Math.max(m, Number(String(r.ticket).slice(1)) || 0), 0);
  return `#${String(max + 1).padStart(4, "0")}`;
}

export const GET = route(async () => {
  if (!(await staff())) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  const { data, error } = await db().from("applications").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return json({ applications: (data as Row[]).map(toApp) });
});

/** Candidatura nova: pelo formulário do site (qualquer visitante) ou cadastrada pela equipe. */
export const POST = route(
  async (req) => {
    const body = await readJson<Record<string, unknown>>(req);
    const s = await staff();
    const source = s && (body.source === "indicacao" || body.source === "manual") ? body.source : "site";
    const name = text(body.name, 120);
    const phone = text(body.phone, 40);
    const email = text(body.email, 200).toLowerCase() || null;
    const resumeUrl = text(body.resumeUrl, 1000) || null;
    if (!name || phone.replace(/\D/g, "").length < 10) return json({ error: "Informe nome e telefone com DDD." }, 400);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "E-mail inválido." }, 400);
    if (resumeUrl && !/^https?:\/\/\S+$/i.test(resumeUrl)) return json({ error: "O link do currículo precisa começar com http:// ou https://." }, 400);

    const { data: job } = await db().from("jobs").select("id, code, title, status, recruiter_email").eq("id", text(body.jobId, 60)).maybeSingle();
    if (!job) return json({ error: "Vaga não encontrada." }, 404);
    if (source === "site" && job.status !== "aberta") return json({ error: "Esta vaga não está recebendo candidaturas." }, 400);

    const now = Date.now();
    const history: History[] = [{ at: now, by: source === "site" ? "Site" : s!.name, text: source === "site" ? "Candidatura recebida pelo site" : `Cadastrada pela equipe (${source === "indicacao" ? "Indicação" : "Cadastro manual"})` }];
    const row = {
      id: `c${now}${Math.random().toString(36).slice(2, 6)}`,
      ticket: await nextTicket(),
      job_id: job.id,
      job_code: job.code,
      job_title: job.title,
      name,
      phone,
      email,
      resume_url: resumeUrl,
      message: text(body.message, 2000) || null,
      source,
      status: "nova" as Stage,
      recruiter_email: job.recruiter_email,
      history,
    };
    const { data, error } = await db().from("applications").insert(row).select("*").single();
    if (error) throw error;
    await notify(job.recruiter_email, `Nova candidatura: ${name} (${job.code})`);
    return json({ application: toApp(data as Row) });
  },
  { write: true },
);

/** Mudanças da equipe: etapa, recrutador, arquivar/voltar, observação. Cada uma entra no histórico. */
export const PATCH = route(
  async (req) => {
    const s = await staff();
    if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
    const body = await readJson<{ id: string; action: string; value?: string }>(req);
    const { data: cur } = await db().from("applications").select("*").eq("id", String(body.id ?? "")).maybeSingle();
    if (!cur) return json({ error: "Candidatura não encontrada." }, 404);
    const app = cur as Row;
    let patch: Partial<Row> = {};
    let note = "";
    let stage: Stage | undefined;
    switch (body.action) {
      case "move": {
        const to = body.value as Stage;
        if (!(to in stageNames)) return json({ error: "Etapa inválida." }, 400);
        if (to === app.status) return json({ application: toApp(app) });
        patch = { status: to };
        note = `Etapa: ${stageNames[app.status]} → ${stageNames[to]}`;
        stage = to;
        break;
      }
      case "assign": {
        const email = text(body.value, 200).toLowerCase() || null;
        if (email === app.recruiter_email) return json({ application: toApp(app) });
        patch = { recruiter_email: email };
        note = email ? `Recrutador: ${email.split("@")[0]}` : "Recrutador removido";
        await notify(email, `Candidatura para você: ${app.name} (${app.job_code})`);
        break;
      }
      case "archive":
        patch = { archived_at: new Date().toISOString() };
        note = "Arquivada";
        break;
      case "restore":
        patch = { archived_at: null };
        note = "Voltou ao funil";
        break;
      case "notes":
        patch = { notes: text(body.value, 5000) || null };
        note = "Observação atualizada";
        break;
      default:
        return json({ error: "Ação inválida." }, 400);
    }
    const history = [...app.history, { at: Date.now(), by: s.name, text: note, ...(stage ? { stage } : {}) }];
    const { data, error } = await db().from("applications").update({ ...patch, history }).eq("id", app.id).select("*").single();
    if (error) throw error;
    return json({ application: toApp(data as Row) });
  },
  { write: true },
);
