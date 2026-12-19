"use client";

// Vagas (no banco, pelo servidor), avisos e favoritos (no navegador).
import { useCallback, useEffect, useState } from "react";
import { seedJobs, type Job } from "@/content/data";
import { companyJobs } from "@/content/empresa";
import { intlLocale, type Locale } from "@/lib/i18n";
import { withUtm } from "@/lib/jobClicks";
import { createLocalStore } from "@/lib/localStore";

// ---------------------------------------------------------------- vagas
/** "site" = só as vagas no ar (visitantes); "todas" = todas, para a equipe logada. */
export type JobScope = "site" | "todas";

/** Vagas do código: aparecem no HTML estático e ficam no ar se o banco não responder. */
const fallbackJobs = [...companyJobs, ...seedJobs];

type Cache = { jobs: Job[] | null; error: string; listeners: Set<() => void>; loading: Promise<void> | null };
const caches: Record<JobScope, Cache> = {
  site: { jobs: null, error: "", listeners: new Set(), loading: null },
  todas: { jobs: null, error: "", listeners: new Set(), loading: null },
};
const emit = (scope: JobScope) => caches[scope].listeners.forEach((f) => f());

function refresh(scope: JobScope): Promise<void> {
  const c = caches[scope];
  c.loading ??= fetch(scope === "todas" ? "/api/jobs?todas=1" : "/api/jobs", { cache: "no-store", credentials: "same-origin" })
    .then(async (res) => {
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Não foi possível carregar as vagas.");
      c.jobs = data.jobs as Job[];
      c.error = "";
    })
    .catch((e: Error) => {
      // O site público continua com as vagas do código; o painel mostra o erro.
      if (scope === "site") c.jobs ??= fallbackJobs;
      else c.jobs ??= [];
      c.error = e.message;
    })
    .finally(() => {
      c.loading = null;
      emit(scope);
    });
  return c.loading;
}

async function send(url: string, method: string, body?: unknown) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined, credentials: "same-origin" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Não foi possível salvar.");
  return data;
}

/** Atualiza a vaga na tela na hora e grava no servidor; se der erro, recarrega e avisa. */
function applyLocal(change: (list: Job[]) => Job[]) {
  for (const scope of ["site", "todas"] as const) {
    const c = caches[scope];
    if (c.jobs) c.jobs = change(c.jobs);
    emit(scope);
  }
}

async function persist(run: () => Promise<{ job?: Job }>) {
  try {
    const data = await run();
    if (data.job) applyLocal((list) => list.map((j) => (j.id === data.job!.id ? data.job! : j)));
  } catch (e) {
    window.alert((e as Error).message);
  }
  refresh("todas");
  refresh("site");
}

export function useJobs(scope: JobScope = "site") {
  const c = caches[scope];
  const [, setTick] = useState(0);
  useEffect(() => {
    const f = () => setTick((t) => t + 1);
    c.listeners.add(f);
    if (!c.jobs) refresh(scope);
    return () => void c.listeners.delete(f);
  }, [c, scope]);

  const upsert = useCallback((job: Job) => {
    applyLocal((list) => (list.some((j) => j.id === job.id) ? list.map((j) => (j.id === job.id ? job : j)) : [job, ...list]));
    return persist(() => send("/api/jobs", "PUT", job));
  }, []);
  const remove = useCallback((id: string) => {
    applyLocal((list) => list.filter((j) => j.id !== id));
    return persist(() => send(`/api/jobs?id=${encodeURIComponent(id)}`, "DELETE"));
  }, []);
  const setStage = useCallback((id: string, stage: NonNullable<Job["stage"]>) => {
    applyLocal((list) => list.map((j) => (j.id === id ? { ...j, stage, stageAt: Date.now(), status: stage === "publicada" ? "aberta" : "pausada" } : j)));
    return persist(() => send("/api/jobs/stage", "POST", { id, stage }));
  }, []);

  return { jobs: c.jobs ?? (scope === "site" ? fallbackJobs : []), ready: c.jobs !== null, error: c.error, upsert, remove, setStage };
}

// ---------------------------------------------------------------- arquivo de vagas
export { ARCHIVE_AFTER_DAYS, liveSince, daysLive, isArchived, isPublic } from "@/lib/jobRules";
import { isPublic } from "@/lib/jobRules";

/** A vaga tem página própria no site? Ligado no painel; vagas antigas sem a opção só têm página quando não há link. */
export const jobHasPage = (j: Job) => j.hasPage ?? !j.link;

/** A candidatura é feita pelo formulário do site? Desligado, a página leva ao link (LinkedIn, ATS ou site da empresa). */
export const jobSiteApply = (j: Job) => j.siteApply ?? !j.link;

/** Para onde o card da vaga leva: a página da vaga no site ou o anúncio original (com UTM de origem). */
export const jobTarget = (j: Job, pagePath: string) =>
  jobHasPage(j) || !j.link ? { href: `${pagePath}?id=${j.id}`, external: false } : { href: withUtm(j.link, j.id), external: true };

export function nextJobCode(list: Job[]): string {
  const max = list.reduce((m, j) => Math.max(m, Number(j.code.replace(/\D/g, "")) || 0), 1000);
  return `VR-${max + 1}`;
}

// ---------------------------------------------------------------- sessão
// O login agora é feito no servidor (lib/session.ts). Reexportado aqui para quem já importava daqui.
export { getSession, type Session } from "@/lib/session";

// ---------------------------------------------------------------- avisos
export type Notice = { id: string; to: string; text: string; at: number; read: boolean };
const noticeStore = createLocalStore<Notice[]>("vb-avisos-v1", []);

export function notify(to: string | undefined, text: string) {
  if (!to) return;
  const id = `n${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
  noticeStore.write([{ id, to, text, at: Date.now(), read: false }, ...noticeStore.read()].slice(0, 200));
}

export function useNotices(email: string | undefined) {
  const { value, save } = noticeStore.useValue();
  const mine = value.filter((n) => n.to === email);
  const markAllRead = useCallback(() => save(noticeStore.read().map((n) => (n.to === email ? { ...n, read: true } : n))), [email, save]);
  return { notices: mine, unread: mine.filter((n) => !n.read).length, markAllRead };
}

// ---------------------------------------------------------------- favoritos
const favoritesStore = createLocalStore<string[]>("vb-favoritas-v1", []);

export function useFavorites() {
  const { value, save } = favoritesStore.useValue();
  const toggle = useCallback(
    (id: string) => {
      const list = favoritesStore.read();
      save(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    },
    [save],
  );
  return { favorites: value, toggle };
}

/** Vagas que este navegador abriu, da mais recente para a mais antiga (só no localStorage). */
const recentStore = createLocalStore<string[]>("vr-vistas-v1", []);

export function markViewed(id: string) {
  if (!id || typeof window === "undefined") return;
  const list = recentStore.read();
  if (list[0] === id) return;
  recentStore.write([id, ...list.filter((x) => x !== id)].slice(0, 12));
}

export function useRecentIds() {
  return recentStore.useValue().value;
}

/** Até `max` vagas parecidas: primeiro da mesma área, depois da mesma modalidade. */
export function similarJobs(job: Job, jobs: Job[], max = 3) {
  const open = jobs.filter((j) => j.id !== job.id && isPublic(j));
  const sameArea = open.filter((j) => j.area === job.area);
  const sameMode = open.filter((j) => j.area !== job.area && j.mode === job.mode && j.mode !== "A confirmar");
  return [...sameArea, ...sameMode].slice(0, max);
}

const salaryOpen: Record<Locale, string> = { pt: "A combinar", en: "Negotiable", es: "A convenir" };

/** Salário mensal em reais, no formato do idioma da página. */
export const formatSalary = (v: number, locale: Locale = "pt") =>
  v ? v.toLocaleString(intlLocale[locale], { style: "currency", currency: "BRL", maximumFractionDigits: 0 }) : salaryOpen[locale];

/** Salário da vaga: valor único ou faixa ("R$ 1.200 - R$ 1.800"). */
export const jobSalary = (j: Pick<Job, "salary" | "salaryMax">, locale: Locale = "pt") =>
  j.salary && j.salaryMax && j.salaryMax > j.salary ? `${formatSalary(j.salary, locale)} - ${formatSalary(j.salaryMax, locale)}` : formatSalary(j.salary, locale);
