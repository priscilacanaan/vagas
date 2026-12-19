"use client";

import { useEffect, useState, type DragEvent } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, LogOut } from "lucide-react";
import { card } from "@/components/admin/AdminShell";
import { site, type Job } from "@/content/data";
import { LocalCountNote, Stat } from "@/components/admin/Reports";
import { useApplications } from "@/lib/crm";
import { clicksLabel, useJobClicks, type JobClicks } from "@/lib/jobClicks";
import { isManualJob, stageLabel, stageOf, stages, statusForStage, usePipeline, type Stage } from "@/lib/pipeline";
import { loadSession, signOut, type Session } from "@/lib/session";
import { EXPIRING_DAYS, daysLeft, isExpiring, leftLabel, percent } from "@/lib/relatorios";
import { isArchived, jobSalary, isPublic, useJobs } from "@/lib/stores";

const formatStamp = (t: number) =>
  new Date(t).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

export default function RecruiterPage() {
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    loadSession("recrutador").then((s) => {
      if (!s) window.location.replace("/recrutador/login");
      else setSession(s);
    });
  }, []);
  if (!session) return <div className="grid min-h-screen place-items-center text-sm text-ink-500">Carregando…</div>;

  return (
    <div className="min-h-screen bg-paper">
      <header className="flex flex-wrap items-center gap-3 bg-night-900 px-4 py-3 text-white sm:px-8">
        <a href="/recrutador" className="font-display text-lg">{site.brandName}</a>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Área do recrutador</span>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm">{session.name}</p>
            <p className="text-xs text-white/50">{session.role}</p>
          </div>
          <button
            type="button"
            aria-label="Sair"
            title="Sair"
            onClick={async () => { await signOut("recrutador"); window.location.href = "/recrutador/login"; }}
            className="grid size-9 place-items-center rounded-lg text-white/65 hover:bg-white/10"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </header>
      <main className="px-4 py-8 sm:px-8">
        <h1 className="font-display text-3xl text-ink-900">Pipeline de vagas</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-700">
          Aqui chegam as vagas cadastradas à mão no painel. Arraste o card para outra coluna ou use as setas. Só as vagas em
          “Publicada” aparecem no site.
        </p>
        <Summary />
        <Kanban session={session} />
      </main>
    </div>
  );
}

function Summary() {
  const { jobs, ready } = useJobs();
  const { entries } = usePipeline();
  const { total } = useJobClicks();
  const { applications } = useApplications();
  const manual = jobs.filter(isManualJob);
  if (!ready || !manual.length) return null;
  const now = Date.now();
  const ids = new Set(manual.map((j) => j.id));
  const published = manual.filter((j) => stageOf(j, entries) === "publicada");
  const live = published.filter((j) => isPublic(j, now));
  const waiting = manual.filter((j) => ["nova", "analise", "aprovada"].includes(stageOf(j, entries))).length;
  const expiring = live.filter((j) => isExpiring(j, now)).length;
  const expired = published.filter((j) => isArchived(j, now)).length;
  const clicks = total(manual.map((j) => j.id));
  const apps = applications.filter((a) => ids.has(a.jobId)).length;
  return (
    <section aria-label="Resumo das suas vagas" className="mt-6">
      <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <Stat label="No site" value={live.length} hint="Publicadas e com até 30 dias." />
        <Stat label="Aguardando" value={waiting} hint="Nova, Em análise ou Aprovada." />
        <Stat label={`Expiram em ${EXPIRING_DAYS} dias`} value={expiring} alert={expiring > 0} />
        <Stat label="Passaram de 30 dias" value={expired} alert={expired > 0} hint="Fora do site, no arquivo." />
        <Stat label="Cliques" value={clicks.card} hint={`${clicks.saida} para candidatura (${percent(clicks.saida, clicks.card)})`} />
        <Stat label="Candidaturas pelo site" value={apps} />
      </div>
      <LocalCountNote />
    </section>
  );
}

function Kanban({ session }: { session: Session }) {
  const { jobs, ready, upsert } = useJobs();
  const { entries, setStage } = usePipeline();
  const [over, setOver] = useState<Stage | null>(null);
  const manual = jobs.filter(isManualJob);
  const { of: clicksOf } = useJobClicks();

  function move(job: Job, stage: Stage) {
    if (stageOf(job, entries) === stage) return;
    setStage(job.id, stage, session.name);
    const status = statusForStage(stage);
    if (job.status !== status) upsert({ ...job, status });
  }

  function drop(e: DragEvent<HTMLElement>, stage: Stage) {
    e.preventDefault();
    setOver(null);
    const job = manual.find((j) => j.id === e.dataTransfer.getData("text/plain"));
    if (job) move(job, stage);
  }

  if (!ready) return null;
  if (!manual.length)
    return (
      <div className={`${card} mt-6 max-w-xl text-sm text-ink-700`}>
        Ainda não há vagas cadastradas à mão. Quando alguém usar “Nova vaga” no painel, ela chega aqui na coluna “Nova”.
      </div>
    );

  return (
    <div className="mt-6 flex gap-4 overflow-x-auto pb-4">
      {stages.map((s, i) => {
        const list = manual.filter((j) => stageOf(j, entries) === s.key).sort((a, b) => (entries[b.id]?.at ?? b.createdAt) - (entries[a.id]?.at ?? a.createdAt));
        return (
          <section
            key={s.key}
            aria-label={s.label}
            onDragOver={(e) => { e.preventDefault(); setOver(s.key); }}
            onDragLeave={() => setOver((o) => (o === s.key ? null : o))}
            onDrop={(e) => drop(e, s.key)}
            className={`flex w-64 shrink-0 flex-col rounded-[var(--radius-card)] p-3 transition ${over === s.key ? "bg-brand-500/10 ring-2 ring-brand-500" : "bg-sand-100"}`}
          >
            <header className="px-1 pb-3">
              <h2 className="flex items-center justify-between text-sm font-semibold text-ink-900">
                {s.label} <span className="rounded-full bg-paper-raised px-2 py-0.5 text-xs text-ink-700">{list.length}</span>
              </h2>
              <p className="text-xs text-ink-500">{s.hint}</p>
            </header>
            <ul className="grid min-h-24 content-start gap-3">
              {list.map((j) => (
                <JobCard key={j.id} job={j} stage={s.key} index={i} entry={entries[j.id]} clicks={clicksOf(j.id)} onMove={(to) => move(j, to)} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function JobCard({ job, stage, index, entry, clicks, onMove }: {
  job: Job; stage: Stage; index: number; entry?: { at: number; by?: string }; clicks: JobClicks; onMove: (s: Stage) => void;
}) {
  const prev = stages[index - 1]?.key;
  const next = stages[index + 1]?.key;
  const arrow = "grid size-8 place-items-center rounded-full border border-sand-200 text-ink-700 hover:bg-sand-100 disabled:opacity-30";
  return (
    <li
      draggable
      onDragStart={(e) => { e.dataTransfer.setData("text/plain", job.id); e.dataTransfer.effectAllowed = "move"; }}
      className="cursor-grab rounded-[var(--radius-control)] bg-paper-raised p-3 shadow-soft card-hover active:cursor-grabbing"
    >
      <p className="text-xs text-ink-500">{job.code} · {job.company}</p>
      <p className="font-display text-base leading-snug text-ink-900">{job.title}</p>
      <p className="mt-1 text-xs text-ink-700">{[job.location, job.mode, jobSalary(job)].filter(Boolean).join(" · ")}</p>
      {stage === "publicada" && isArchived(job) && (
        <p className="mt-2 rounded bg-danger/10 px-2 py-1 text-xs text-danger">Mais de 30 dias: saiu do site e está no arquivo do superadmin.</p>
      )}
      {stage === "publicada" && !isArchived(job) && (
        <p className={`mt-2 text-[11px] ${isExpiring(job) ? "font-semibold text-danger" : "text-ink-700"}`}>
          {daysLeft(job) === 0 ? "Sai do site hoje" : `Sai do site em ${leftLabel(daysLeft(job))}`}
        </p>
      )}
      <p className="mt-2 text-[11px] text-ink-700">{clicksLabel(clicks)}</p>
      <p className="mt-1 text-[11px] text-ink-500">
        {entry ? `Em ${stageLabel(stage)} desde ${formatStamp(entry.at)}${entry.by ? ` · ${entry.by}` : ""}` : `Cadastrada em ${formatStamp(job.createdAt)}`}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" aria-label={prev ? `Voltar para ${stageLabel(prev)}` : "Primeira etapa"} title={prev && `Voltar para ${stageLabel(prev)}`} disabled={!prev} onClick={() => prev && onMove(prev)} className={arrow}>
          <ChevronLeft className="size-4" />
        </button>
        <select
          aria-label="Mudar etapa"
          value={stage}
          onChange={(e) => onMove(e.target.value as Stage)}
          className="h-8 min-w-0 flex-1 rounded-full border border-sand-200 bg-paper-raised px-2 text-xs text-ink-900"
        >
          {stages.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
        <button type="button" aria-label={next ? `Avançar para ${stageLabel(next)}` : "Última etapa"} title={next && `Avançar para ${stageLabel(next)}`} disabled={!next} onClick={() => next && onMove(next)} className={arrow}>
          <ChevronRight className="size-4" />
        </button>
        {stage === "publicada" && !isArchived(job) && (
          <a href={`/vaga?id=${job.id}`} target="_blank" rel="noopener noreferrer" aria-label="Ver no site" title="Ver no site" className={arrow}>
            <ExternalLink className="size-4" />
          </a>
        )}
      </div>
    </li>
  );
}
