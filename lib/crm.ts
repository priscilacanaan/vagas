"use client";

// Candidaturas (o "funil de leads" das vagas), guardadas no banco.
import { useCallback, useMemo } from "react";
import { createRemoteStore, sendJson } from "@/lib/remoteStore";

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

// Guardadas no banco. A equipe logada lê todas; o formulário do site só envia.
const store = createRemoteStore<Application[]>("/api/applications", "applications", []);
export const readApplications = () => store.read();

/** Envia a candidatura ao servidor. Devolve a candidatura gravada (com o número do atendimento) ou o erro. */
export async function addApplication(
  input: Omit<Application, "id" | "ticket" | "status" | "createdAt" | "history" | "archivedAt">,
): Promise<{ application: Application } | { error: string }> {
  try {
    const data = await sendJson<{ application: Application }>("/api/applications", "POST", input);
    if (store.read().length) store.refresh();
    return data;
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export function useApplications() {
  const { value } = store.useValue();
  const change = useCallback(async (id: string, action: string, value?: string) => {
    try {
      await sendJson("/api/applications", "PATCH", { id, action, value });
    } catch (e) {
      window.alert((e as Error).message);
    }
    await store.refresh();
  }, []);
  const api = useMemo(
    () => ({
      move: (a: Application, status: Stage) => (a.status !== status ? change(a.id, "move", status) : undefined),
      assign: (a: Application, email: string | undefined) => (a.recruiterEmail !== email ? change(a.id, "assign", email ?? "") : undefined),
      archive: (a: Application) => change(a.id, "archive"),
      restore: (a: Application) => change(a.id, "restore"),
      setNotes: (a: Application, notes: string) => change(a.id, "notes", notes),
    }),
    [change],
  );
  return { applications: value, ...api };
}
