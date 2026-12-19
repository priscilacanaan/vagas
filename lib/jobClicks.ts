"use client";

// Cliques nas vagas (contados no servidor, de todos os visitantes) e UTM dos links de saída.
import { createRemoteStore } from "@/lib/remoteStore";

/** Por vaga: cliques no card da lista e cliques no botão que leva ao LinkedIn, ATS ou site da empresa. */
export type JobClicks = { card: number; saida: number; ultimo?: number };
export type ClickKind = "card" | "saida";

/** Totais por vaga (só a equipe logada lê). */
export const jobClicksStore = createRemoteStore<Record<string, JobClicks>>("/api/clicks", "clicks", {});

const empty: JobClicks = { card: 0, saida: 0 };

export function countJobClick(jobId: string, kind: ClickKind) {
  fetch("/api/clicks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "job", id: jobId, kind }), keepalive: true }).catch(() => undefined);
}

export function useJobClicks() {
  const { value } = jobClicksStore.useValue();
  const of = (jobId: string) => value[jobId] ?? empty;
  /** Soma só as vagas informadas (assim vagas excluídas não entram no total). */
  const total = (jobIds: string[]) =>
    jobIds.reduce((t, id) => ({ card: t.card + of(id).card, saida: t.saida + of(id).saida }), { card: 0, saida: 0 });
  return { clicks: value, of, total };
}

/** Texto curto para o painel: "3 cliques no card · 1 na candidatura". */
export function clicksLabel(c: { card: number; saida: number }) {
  return `${c.card} ${c.card === 1 ? "clique" : "cliques"} no card · ${c.saida} na candidatura`;
}

// ---------------------------------------------------------------- UTM
export const UTM_SOURCE = "vagas_remotas_online";
export const UTM_MEDIUM = "card_vaga";

/**
 * Acrescenta utm_source, utm_medium e utm_campaign (id da vaga) ao link de saída.
 * Mantém os parâmetros e o "#" que o link já tem; links que não são http(s) voltam iguais.
 */
export function withUtm(link: string, jobId: string): string {
  const raw = link.trim();
  if (!/^https?:\/\/[^\s]+$/i.test(raw)) return link;
  const hashAt = raw.indexOf("#");
  const hash = hashAt >= 0 ? raw.slice(hashAt) : "";
  const beforeHash = hashAt >= 0 ? raw.slice(0, hashAt) : raw;
  const queryAt = beforeHash.indexOf("?");
  const base = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
  // Mantém os parâmetros do link como estão (sem recodificar) e troca só os nossos três.
  const ours = ["utm_source", "utm_medium", "utm_campaign"];
  const kept = (queryAt >= 0 ? beforeHash.slice(queryAt + 1) : "")
    .split("&")
    .filter((p) => p && !ours.includes(p.split("=")[0].toLowerCase()));
  const utm = [`utm_source=${UTM_SOURCE}`, `utm_medium=${UTM_MEDIUM}`, `utm_campaign=${encodeURIComponent(jobId)}`];
  return `${base}?${[...kept, ...utm].join("&")}${hash}`;
}
