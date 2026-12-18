"use client";

// Candidaturas (o "funil de leads" das vagas) — modo demonstração.
import { useCallback, useMemo } from "react";
import { seedJobs } from "@/content/data";
import { createLocalStore } from "@/lib/localStore";
import { getSession, notify } from "@/lib/stores";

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

const DAY = 86_400_000;
const ticket = (n: number) => `#${String(n).padStart(4, "0")}`;

function examples(): Application[] {
  const names = [
    "Larissa Costa", "Carlos Eduardo", "Camila Rocha", "Diego Farias", "Patrícia Melo", "André Pinheiro", "Júlia Nunes", "Marcos Vinícius",
    "Beatriz Lima", "Rafael Souza", "Fernanda Alves", "Thiago Barros", "Aline Castro", "Lucas Moraes", "Vanessa Reis", "Gustavo Pires",
  ];
  return Array.from({ length: 64 }, (_, i) => {
    const job = seedJobs[(i * 5) % seedJobs.length];
    const ago = Math.round((i * 88) / 64);
    const createdAt = Date.now() - ago * DAY - (i % 7) * 3_600_000;
    // algumas contratações recentes, para o mês atual ter números
    const wanted = i % 7 === 3 ? 4 : Math.min(ago > 40 ? 4 : ago > 15 ? 3 : ago > 5 ? 2 : 1, (i * 7) % 5);
    const history: HistoryEvent[] = [{ at: createdAt, by: "Site", text: "Candidatura recebida" }];
    let at = createdAt;
    for (let s = 1; s <= wanted; s++) {
      at = Math.min(Date.now(), at + (2 + ((i * s) % 40)) * 3_600_000);
      history.push({ at, by: "Equipe", text: `Etapa: ${stages[s - 1].label} → ${stages[s].label}`, stage: stages[s].key });
    }
    return {
      id: `ex${i}`,
      ticket: ticket(64 - i),
      jobId: job.id,
      jobCode: job.code,
      jobTitle: job.title,
      name: `${names[i % names.length]}${i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ""}`,
      phone: `(91) 90000-${String(1000 + i)}`,
      source: (i % 6 === 0 ? "indicacao" : i % 9 === 0 ? "manual" : "site") as Source,
      status: stages[wanted].key,
      recruiterEmail: i % 13 === 0 ? undefined : job.recruiterEmail,
      createdAt,
      archivedAt: ago > 60 && wanted < 4 && i % 2 === 0 ? createdAt + 20 * DAY : undefined,
      history,
    };
  });
}

const store = createLocalStore<Application[]>("vb-candidaturas-v2", examples());
export const readApplications = () => store.read();

const nextTicket = (list: Application[]) => ticket(list.reduce((m, a) => Math.max(m, Number(a.ticket.slice(1)) || 0), 0) + 1);
const who = () => getSession()?.name ?? "Sistema";

export function addApplication(
  input: Omit<Application, "id" | "ticket" | "status" | "createdAt" | "history" | "archivedAt">,
) {
  const list = store.read();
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
        store.read().map((a) =>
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
  return { applications: value, ...api };
}
