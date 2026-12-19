import "server-only";
import type { Job, JobStatus } from "@/content/data";

// Conversão entre a vaga do site (camelCase, datas em ms) e a linha da tabela jobs (snake_case, timestamptz).
export type JobRow = {
  id: string;
  code: string;
  title: string;
  company: string;
  area: string;
  level: string;
  mode: string;
  location: string | null;
  contract: string;
  salary: number;
  salary_max: number | null;
  schedule: string | null;
  urgent: boolean | null;
  description: string;
  link: string | null;
  has_page: boolean | null;
  site_apply: boolean | null;
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  highlight: boolean | null;
  recruiter_email: string | null;
  created_at: string;
  republished_at: string | null;
  stage: Job["stage"] | null;
  stage_at: string | null;
  stage_by: string | null;
};

const ms = (v: string | null) => (v ? new Date(v).getTime() : undefined);
const iso = (v: number | undefined) => (typeof v === "number" && Number.isFinite(v) ? new Date(v).toISOString() : null);
const opt = <T,>(v: T | null) => (v === null ? undefined : v);

export function rowToJob(r: JobRow): Job {
  const job: Job = {
    id: r.id,
    code: r.code,
    title: r.title,
    company: r.company,
    area: r.area,
    level: r.level,
    mode: r.mode,
    location: opt(r.location),
    contract: r.contract,
    salary: r.salary,
    salaryMax: opt(r.salary_max),
    schedule: opt(r.schedule),
    urgent: opt(r.urgent),
    description: r.description,
    link: opt(r.link),
    hasPage: opt(r.has_page),
    siteApply: opt(r.site_apply),
    requirements: r.requirements,
    benefits: r.benefits,
    status: r.status,
    highlight: opt(r.highlight),
    recruiterEmail: opt(r.recruiter_email),
    createdAt: ms(r.created_at)!,
    republishedAt: ms(r.republished_at),
    stage: opt(r.stage),
    stageAt: ms(r.stage_at),
    stageBy: opt(r.stage_by),
  };
  for (const k of Object.keys(job) as (keyof Job)[]) if (job[k] === undefined) delete job[k];
  return job;
}

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const optStr = (v: unknown, max = 300) => str(v, max) || null;
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => str(x, 500)).filter(Boolean).slice(0, 50) : []);
const int = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v) : 0);
const bool = (v: unknown) => (typeof v === "boolean" ? v : null);
const statuses: JobStatus[] = ["aberta", "pausada", "preenchida"];

/** Valida o que veio do painel. Devolve a linha ou o motivo da recusa. Campos do kanban não entram aqui. */
export function jobToRow(input: Partial<Job>): Omit<JobRow, "stage" | "stage_at" | "stage_by"> | { error: string } {
  const id = str(input.id, 60);
  if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) return { error: "Id de vaga inválido." };
  const title = str(input.title, 200);
  if (!title) return { error: "Informe o cargo." };
  const link = optStr(input.link, 2000);
  if (link && !/^https?:\/\/\S+$/i.test(link)) return { error: "O link precisa começar com http:// ou https://." };
  const status = statuses.includes(input.status as JobStatus) ? (input.status as JobStatus) : "pausada";
  const salaryMax = int(input.salaryMax);
  return {
    id,
    code: str(input.code, 30) || id,
    title,
    company: str(input.company, 200),
    area: str(input.area, 100),
    level: str(input.level, 100),
    mode: str(input.mode, 100),
    location: optStr(input.location),
    contract: str(input.contract, 100),
    salary: int(input.salary),
    salary_max: salaryMax || null,
    schedule: optStr(input.schedule),
    urgent: bool(input.urgent),
    description: str(input.description, 20000),
    link,
    has_page: bool(input.hasPage),
    site_apply: bool(input.siteApply),
    requirements: list(input.requirements),
    benefits: list(input.benefits),
    status,
    highlight: bool(input.highlight),
    recruiter_email: optStr(input.recruiterEmail, 200)?.toLowerCase() ?? null,
    created_at: iso(input.createdAt) ?? new Date().toISOString(),
    republished_at: iso(input.republishedAt),
  };
}
