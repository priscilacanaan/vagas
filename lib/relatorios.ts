"use client";

// Contas dos relatórios do painel e da área do recrutador.
// O site é de vagas remotas em qualquer país: o que importa é a vaga ser remota, não onde fica a empresa.
import type { Job } from "@/content/data";
import type { Application } from "@/lib/crm";
import type { JobClicks } from "@/lib/jobClicks";
import { ARCHIVE_AFTER_DAYS, daysLive, isArchived, isPublic } from "@/lib/stores";

/** Vaga no site que sai do ar em até tantos dias entra em "perto de expirar". */
export const EXPIRING_DAYS = 7;

/** Dias que faltam para a vaga sair do site (0 = sai hoje). */
export const daysLeft = (j: Job, now = Date.now()) => Math.max(0, ARCHIVE_AFTER_DAYS - daysLive(j, now));
export const isExpiring = (j: Job, now = Date.now()) => isPublic(j, now) && daysLeft(j, now) <= EXPIRING_DAYS;

export type Situation = "site" | "arquivo" | "pausada" | "preenchida";
export const situationLabel: Record<Situation, string> = {
  site: "No site",
  arquivo: "No arquivo",
  pausada: "Pausada",
  preenchida: "Preenchida",
};

export function situationOf(j: Job, now = Date.now()): Situation {
  if (j.status === "preenchida") return "preenchida";
  if (j.status === "pausada") return "pausada";
  return isArchived(j, now) ? "arquivo" : "site";
}

/** Região em que a vaga aceita candidatos, a partir do texto livre do campo Local. */
export function regionOf(location?: string): string {
  const l = (location ?? "").toLowerCase();
  if (!l.trim() || /confirmar|não informado|nao informado/.test(l)) return "A confirmar";
  if (/anywhere|qualquer|mundo|global|worldwide|internacional/.test(l)) return "Qualquer lugar";
  if (/brasil|brazil/.test(l)) return "Brasil";
  if (/am[ée]rica latina|latam|latin/.test(l)) return "América Latina";
  if (/eua|usa|estados unidos|canad/.test(l)) return "EUA e Canadá";
  if (/europa|europe|portugal|espanha|reino unido|alemanha|frança|irlanda/.test(l)) return "Europa";
  return "Outros países";
}

export type JobRow = {
  job: Job;
  situation: Situation;
  left: number;
  card: number;
  saida: number;
  applications: number;
};

/** Uma linha por vaga, já com cliques e candidaturas do navegador. */
export function jobRows(jobs: Job[], clicks: (id: string) => JobClicks, applications: Application[], now = Date.now()): JobRow[] {
  const apps = new Map<string, number>();
  for (const a of applications) apps.set(a.jobId, (apps.get(a.jobId) ?? 0) + 1);
  return jobs.map((job) => ({
    job,
    situation: situationOf(job, now),
    left: daysLeft(job, now),
    card: clicks(job.id).card,
    saida: clicks(job.id).saida,
    applications: apps.get(job.id) ?? 0,
  }));
}

/** Conta quantas vezes cada valor aparece, do maior para o menor. */
export function countBy<T>(list: T[], key: (x: T) => string): { name: string; count: number }[] {
  const m = new Map<string, number>();
  for (const x of list) m.set(key(x), (m.get(key(x)) ?? 0) + 1);
  return [...m.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const percent = (part: number, whole: number) => (whole ? `${Math.round((part / whole) * 100)}%` : "–");

export const formatDay = (t: number) =>
  new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "America/Sao_Paulo" });

export const leftLabel = (n: number) => (n === 0 ? "sai hoje" : n === 1 ? "1 dia" : `${n} dias`);
