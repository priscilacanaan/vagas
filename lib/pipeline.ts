"use client";

// Pipeline das vagas cadastradas à mão no painel, mostrado como kanban na área do recrutador.
// A etapa fica numa coleção própria (não muda o formato da vaga) e controla se a vaga aparece no site:
// só "Publicada" deixa a vaga aberta; as outras etapas deixam a vaga pausada.
import { useCallback } from "react";
import { seedJobs, type Job, type JobStatus } from "@/content/data";
import { createLocalStore } from "@/lib/localStore";

export type Stage = "nova" | "analise" | "aprovada" | "publicada" | "arquivada";

export const stages: { key: Stage; label: string; hint: string }[] = [
  { key: "nova", label: "Nova", hint: "Acabou de chegar do cadastro manual" },
  { key: "analise", label: "Em análise", hint: "Conferindo texto, salário e link" },
  { key: "aprovada", label: "Aprovada", hint: "Pronta para ir ao ar" },
  { key: "publicada", label: "Publicada", hint: "Aparece no site" },
  { key: "arquivada", label: "Arquivada", hint: "Fora do site" },
];

export const stageLabel = (s: Stage) => stages.find((x) => x.key === s)!.label;

/** Situação da vaga no site em cada etapa. */
export const statusForStage = (s: Stage): JobStatus => (s === "publicada" ? "aberta" : "pausada");

export type StageEntry = { stage: Stage; at: number; by?: string };
export const pipelineStore = createLocalStore<Record<string, StageEntry>>("vr-pipeline-v1", {});

const seedIds = new Set(seedJobs.map((j) => j.id));
/** Vaga cadastrada à mão no painel (as vagas iniciais do site ficam de fora). */
export const isManualJob = (j: Job) => !seedIds.has(j.id);

/** Etapa da vaga. Vagas manuais criadas antes do kanban entram pela situação que já tinham. */
export const stageOf = (j: Job, map: Record<string, StageEntry>): Stage =>
  map[j.id]?.stage ?? (j.status === "aberta" ? "publicada" : j.status === "preenchida" ? "arquivada" : "nova");

/** Chamado quando uma vaga manual nova é salva no painel: ela chega ao kanban como "Nova", ainda fora do site. */
export function receiveNewJob(job: Job): Job {
  if (!isManualJob(job)) return job;
  pipelineStore.write({ ...pipelineStore.read(), [job.id]: { stage: "nova", at: Date.now() } });
  return { ...job, status: statusForStage("nova") };
}

export function usePipeline() {
  const { value, save } = pipelineStore.useValue();
  const setStage = useCallback(
    (id: string, stage: Stage, by?: string) => save({ ...pipelineStore.read(), [id]: { stage, at: Date.now(), by } }),
    [save],
  );
  return { entries: value, setStage };
}
