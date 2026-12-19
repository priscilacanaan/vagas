"use client";

// Pipeline das vagas cadastradas à mão no painel, mostrado como kanban na área do recrutador.
// A etapa fica gravada na própria vaga, no banco (colunas stage/stage_at/stage_by), e controla se a vaga aparece no site:
// só "Publicada" deixa a vaga aberta; as outras etapas deixam a vaga pausada.
import { seedJobs, type Job, type JobStatus } from "@/content/data";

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

const seedIds = new Set(seedJobs.map((j) => j.id));
/** Vaga cadastrada à mão no painel (as vagas iniciais do site ficam de fora). */
export const isManualJob = (j: Job) => !seedIds.has(j.id);

/** Etapa da vaga. Vagas manuais sem etapa gravada entram pela situação que já tinham. */
export const stageOf = (j: Job): Stage =>
  j.stage ?? (j.status === "aberta" ? "publicada" : j.status === "preenchida" ? "arquivada" : "nova");

/** Quando a vaga chegou à etapa atual (para ordenar as colunas). */
export const stageAt = (j: Job) => j.stageAt ?? j.createdAt;
