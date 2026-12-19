"use client";

// Vagas, equipe, sessão, avisos e favoritos — modo demonstração (guardado no navegador).
import { useCallback } from "react";
import { demoUsers, type AdminUser } from "@/content/admin";
import { seedJobs, type Job } from "@/content/data";
import { companyJobs } from "@/content/empresa";
import { intlLocale, type Locale } from "@/lib/i18n";
import { withUtm } from "@/lib/jobClicks";
import { createLocalStore } from "@/lib/localStore";
import { receiveNewJob } from "@/lib/pipeline";

// v4: entram as vagas da empresa (content/empresa.ts) antes das vagas iniciais.
export const jobsStore = createLocalStore<Job[]>("vb-vagas-v4", [...companyJobs, ...seedJobs]);
export const teamStore = createLocalStore<AdminUser[]>("vb-equipe-v1", demoUsers);

export function useJobs() {
  const { value, ready, save } = jobsStore.useValue();
  const upsert = useCallback(
    (job: Job) => {
      const list = jobsStore.read();
      // Vaga nova cadastrada à mão vai para o kanban do recrutador (etapa "Nova") antes de ir ao site.
      save(list.some((j) => j.id === job.id) ? list.map((j) => (j.id === job.id ? job : j)) : [receiveNewJob(job), ...list]);
    },
    [save],
  );
  const remove = useCallback((id: string) => save(jobsStore.read().filter((j) => j.id !== id)), [save]);
  return { jobs: value, ready, upsert, remove };
}

// ---------------------------------------------------------------- arquivo de vagas
/** Vagas com mais de 30 dias no site saem do ar e vão para o arquivo, para o superadmin analisar. */
export const ARCHIVE_AFTER_DAYS = 30;
const DAY = 86_400_000;

/** Desde quando a vaga está no ar: a inclusão, ou a última vez que foi republicada no arquivo. */
export const liveSince = (j: Job) => j.republishedAt ?? j.createdAt;
export const daysLive = (j: Job, now = Date.now()) => Math.floor((now - liveSince(j)) / DAY);
export const isArchived = (j: Job, now = Date.now()) => now - liveSince(j) > ARCHIVE_AFTER_DAYS * DAY;
/** Aparece no site: aberta e com até 30 dias. */
export const isPublic = (j: Job, now = Date.now()) => j.status === "aberta" && !isArchived(j, now);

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

export function useTeam() {
  const { value, save } = teamStore.useValue();
  return { users: value, save };
}

// ---------------------------------------------------------------- sessão
// Painel /admin (superadmin): só entra o login especial da Priscila.
// ATENÇÃO: o site não tem servidor, então este login e esta senha ficam no código
// que vai para o navegador e podem ser lidos por quem abrir o código-fonte.
// Não é proteção forte; para proteção real é preciso um backend com autenticação.
export type Session = { name: string; email: string; role: string; expiresAt: number };
const SESSION_KEY = "vb-sessao";
const SUPERADMIN_LOGIN = "priscila";
const SUPERADMIN_PASSWORD = "1986";
/** E-mail da conta superadmin da equipe, para os avisos do painel continuarem chegando. */
const SUPERADMIN_EMAIL = "superadmin@demo.vagasbelem.com";

export function signIn(login: string, password: string): { session: Session } | { error: string } {
  if (login.trim().toLowerCase() !== SUPERADMIN_LOGIN || password !== SUPERADMIN_PASSWORD) return { error: "Login ou senha incorretos." };
  const session = { name: "Priscila", email: SUPERADMIN_EMAIL, role: "Superadmin", expiresAt: Date.now() + 8 * 3_600_000 };
  // sessionStorage: a sessão acaba ao fechar a aba.
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  localStorage.removeItem(SESSION_KEY); // apaga sessões antigas guardadas no localStorage
  return { session };
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "null") as Session | null;
    return s && s.role === "Superadmin" && s.expiresAt > Date.now() ? s : null;
  } catch {
    return null;
  }
}

export const signOut = () => {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
};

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
