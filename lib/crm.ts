"use client";

// Candidaturas (o "funil de leads" das vagas) — modo demonstração.
import { useCallback, useMemo } from "react";
import { createLocalStore } from "@/lib/localStore";
import { getSession } from "@/lib/session";
import { notify } from "@/lib/stores";

export type Stage = "nova" | "triagem" | "entrevista" | "proposta" | "contratado";
export const stages: { key: Stage; label: string }[] = [
  { key: "nova", label: "Nova" },
  { key: "triagem", label: "Triagem" },
  { key: "entrevista", label: "Entrevista" },
  { key: "proposta", label: "Proposta" },
  { key: "contratado", label: "Contratado" },
];
export const stageLabel = (s: Stage) => stages.find((x) => x.key === s)?.label ?? s;

export type Source = "site" | "indicacao" | "manual";
export const sourceLabel: Record<Source, string> = { site: "Site", indicacao: "Indicação", manual: "Cadastro manual" };

export type HistoryEvent = { at: number; by: string; text: string; stage?: Stage };

export type Application = {
  id: string;
  /** Número do atendimento, ex.: #0042. */
  ticket: string;
  jobId: string;
  jobCode: string;
  jobTitle: string;
  name: string;
  phone: string;
  email?: string;
  /** Link do currículo ou do perfil profissional. */
  resumeUrl?: string;
  message?: string;
  source: Source;
  status: Stage;
  recruiterEmail?: string;
  createdAt: number;
  archivedAt?: number;
  notes?: string;
  history: HistoryEvent[];
};

const ticket = (n: number) => `#${String(n).padStart(4, "0")}`;

// Começa vazio: só entram candidaturas de verdade, feitas pelo formulário do site.
// Versões antigas guardavam 64 exemplos inventados (ids "ex…"); eles são ignorados.
const isExample = (a: Application) => a.id.startsWith("ex");
const store = createLocalStore<Application[]>("vb-candidaturas-v2", []);
export const readApplications = () => store.read().filter((a) => !isExample(a));

const nextTicket = (list: Application[]) => ticket(list.reduce((m, a) => Math.max(m, Number(a.ticket.slice(1)) || 0), 0) + 1);
const who = () => getSession()?.name ?? "Sistema";

export function addApplication(
  input: Omit<Application, "id" | "ticket" | "status" | "createdAt" | "history" | "archivedAt">,
) {
  const list = readApplications();
  const now = Date.now();
  const text = input.source === "site" ? "Candidatura recebida pelo site" : `Cadastrada pela equipe (${sourceLabel[input.source]})`;
  const item: Application = {
    ...input,
    id: `c${now}`,
    ticket: nextTicket(list),
    status: "nova",
    createdAt: now,
    history: [{ at: now, by: input.source === "site" ? "Site" : who(), text }],
  };
  store.write([item, ...list]);
  notify(input.recruiterEmail, `Nova candidatura: ${input.name} (${input.jobCode})`);
  return item;
}

export function useApplications() {
  const { value, save } = store.useValue();
  const change = useCallback(
    (id: string, patch: Partial<Application>, text: string, stage?: Stage) => {
      save(
        readApplications().map((a) =>
          a.id === id ? { ...a, ...patch, history: [...a.history, { at: Date.now(), by: who(), text, stage }] } : a,
        ),
      );
    },
    [save],
  );
  const api = useMemo(
    () => ({
      move(a: Application, status: Stage) {
        if (a.status !== status) change(a.id, { status }, `Etapa: ${stageLabel(a.status)} → ${stageLabel(status)}`, status);
      },
      assign(a: Application, email: string | undefined) {
        if (a.recruiterEmail === email) return;
        change(a.id, { recruiterEmail: email }, email ? `Recrutador: ${email.split("@")[0]}` : "Recrutador removido");
        notify(email, `Candidatura para você: ${a.name} (${a.jobCode})`);
      },
      archive: (a: Application) => change(a.id, { archivedAt: Date.now() }, "Arquivada"),
      restore: (a: Application) => change(a.id, { archivedAt: undefined }, "Voltou ao funil"),
      setNotes: (a: Application, notes: string) => change(a.id, { notes }, "Observação atualizada"),
    }),
    [change],
  );
  return { applications: value.filter((a) => !isExample(a)), ...api };
}
