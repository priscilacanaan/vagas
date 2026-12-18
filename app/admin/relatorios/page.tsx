"use client";

import { useState } from "react";
import { AdminShell, PageTitle, card, primary } from "@/components/admin/AdminShell";
import { stageLabel, useApplications } from "@/lib/crm";
import { bySource, defaultMetaStore, hiredIn, metasStore, monthLabel, monthOf, previousMonth, ranking, receivedIn, summary } from "@/lib/metas";
import { useJobs, useTeam } from "@/lib/stores";

export default function ReportsPage() {
  return <AdminShell active="relatorios" requires="relatorios">{() => <Board />}</AdminShell>;
}

const COLORS = ["#2d4fa8", "#f29a55", "#6f8fd8", "#7a8091", "#1b3068"];
const STALLED_DAYS = 7;

function Board() {
  const { applications } = useApplications();
  const { jobs } = useJobs();
  const { users } = useTeam();
  const { value: metas } = metasStore.useValue();
  const { value: fallback } = defaultMetaStore.useValue();
  const current = monthOf(Date.now());
  const [month, setMonth] = useState(current);
  const [area, setArea] = useState("");

  const areaOf = (jobId: string) => jobs.find((j) => j.id === jobId)?.area;
  const list = area ? applications.filter((a) => areaOf(a.jobId) === area) : applications;
  const months = Array.from(new Set([current, ...applications.map((a) => monthOf(a.createdAt))])).sort().reverse();
  const now = summary(list, month);
  const before = summary(list, previousMonth(month));
  const sources = bySource(list, month);
  const people = users.filter((u) => u.active && u.role === "Recrutador");
  const rows = ranking(list, month, people, metas, fallback);
  const received = receivedIn(list, month);
  const noRecruiter = received.filter((a) => !a.recruiterEmail && !a.archivedAt);

  // horas entre a entrada e a primeira mudança de etapa
  const firstContact = people.map((p) => {
    const hours = received
      .filter((a) => a.recruiterEmail === p.email)
      .flatMap((a) => {
        const h = a.history.find((x) => x.stage);
        return h ? [(h.at - a.createdAt) / 3_600_000] : [];
      });
    return { name: p.name, count: hours.length, mean: hours.length ? hours.reduce((s, h) => s + h, 0) / hours.length : null };
  });

  const stalled = list
    .filter((a) => !a.archivedAt && a.status !== "contratado")
    .map((a) => ({ a, days: Math.floor((Date.now() - a.history.reduce((m, h) => (h.stage ? Math.max(m, h.at) : m), a.createdAt)) / 86_400_000) }))
    .filter((x) => x.days > STALLED_DAYS)
    .sort((x, y) => y.days - x.days);

  const hires = hiredIn(list, month);
  const payroll = hires.reduce((s, a) => s + (jobs.find((j) => j.id === a.jobId)?.salary ?? 0), 0);

  function csv() {
    const lines = [["Recrutador", "Candidatos", "Contratações", "% da meta"], ...rows.map((r) => [r.name, r.received, r.hired, r.meta.contratados ? `${r.reached}%` : "sem meta"])];
    const text = "﻿" + lines.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `relatorio-${month}.csv` });
    link.click();
    URL.revokeObjectURL(url);
  }

  // fatias da pizza: contratações por origem
  const slices = sources.filter((s) => s.hired);
  let acc = 0;
  const gradient = slices
    .map((s, i) => {
      const start = acc;
      acc += (s.hired / hires.length) * 100;
      return `${COLORS[i % COLORS.length]} ${start}% ${acc}%`;
    })
    .join(", ");

  return (
    <>
      <PageTitle title="Relatórios" text="Números do mês, calculados na hora a partir das candidaturas.">
        <button type="button" onClick={csv} className={primary}>Baixar CSV</button>
      </PageTitle>
      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        <label>Mês{" "}
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3 capitalize">
            {months.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
          </select>
        </label>
        <label>Área{" "}
          <select value={area} onChange={(e) => setArea(e.target.value)} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3">
            <option value="">Todas</option>
            {Array.from(new Set(jobs.map((j) => j.area))).sort().map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Compare label="Candidaturas" value={now.received} previous={before.received} />
        <Compare label="Contratações" value={now.hired} previous={before.hired} />
        <Compare label="Conversão" value={now.conversion} previous={before.conversion} suffix="%" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className={card}>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-500">Sem recrutador</p>
          <p className={`font-display mt-1 text-3xl ${noRecruiter.length ? "text-danger" : ""}`}>{noRecruiter.length}</p>
          <ul className="mt-1 text-xs text-ink-700">{noRecruiter.slice(0, 5).map((a) => <li key={a.id}>{a.name} · {a.jobCode}</li>)}</ul>
        </div>
        <div className={card}>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-500">Paradas há mais de {STALLED_DAYS} dias (hoje)</p>
          <p className={`font-display mt-1 text-3xl ${stalled.length ? "text-danger" : ""}`}>{stalled.length}</p>
          <ul className="mt-1 text-xs text-ink-700">{stalled.slice(0, 5).map(({ a, days }) => <li key={a.id}>{a.name} · {stageLabel(a.status)} · {days} dias</li>)}</ul>
        </div>
        <div className={card}>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-500">Salários das contratações</p>
          <p className="font-display mt-1 text-3xl">{payroll.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}</p>
          <p className="mt-1 text-xs text-ink-500">Soma mensal das vagas preenchidas no mês, sem as vagas a combinar.</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="font-display text-xl">Conversão por origem</h2>
          <Table head={["Origem", "Candidatos", "Contratados", "Taxa"]} rows={sources.map((s) => [s.name, s.received, s.hired, `${s.rate}%`])} />
        </section>
        <section className={card}>
          <h2 className="font-display text-xl">Contratações por origem</h2>
          {slices.length === 0 ? <p className="mt-3 text-sm text-ink-500">Nenhuma contratação neste mês.</p> : (
            <div className="mt-3 flex flex-wrap items-center gap-6">
              <div role="img" aria-label="Gráfico de pizza das contratações por origem" className="size-36 rounded-full" style={{ background: `conic-gradient(${gradient})` }} />
              <ul className="space-y-1 text-sm">
                {slices.map((s, i) => (
                  <li key={s.name} className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} aria-hidden />{s.name}: {s.hired} ({Math.round((s.hired / hires.length) * 100)}%)</li>
                ))}
              </ul>
            </div>
          )}
        </section>
        <section className={card}>
          <h2 className="font-display text-xl">Tempo até o primeiro contato</h2>
          <Table head={["Recrutador", "Com contato", "Tempo médio"]} rows={firstContact.map((f) => [f.name, f.count, f.mean === null ? "sem contato" : f.mean < 48 ? `${f.mean.toFixed(1)} h` : `${(f.mean / 24).toFixed(1)} dias`])} />
        </section>
        <section className={card}>
          <h2 className="font-display text-xl">Ranking</h2>
          <Table head={["Recrutador", "Candidatos", "Contratados", "Meta"]} rows={rows.map((r) => [r.name, r.received, r.hired, r.meta.contratados ? `${r.reached}%` : "sem meta"])} />
        </section>
      </div>
    </>
  );
}

function Compare({ label, value, previous, suffix = "" }: { label: string; value: number; previous: number; suffix?: string }) {
  const d = value - previous;
  return (
    <div className={card}>
      <p className="text-xs uppercase tracking-[0.14em] text-ink-500">{label}</p>
      <p className="font-display mt-1 text-3xl">{value}{suffix}</p>
      <p className={`text-xs ${d > 0 ? "text-success" : d < 0 ? "text-danger" : "text-ink-500"}`}>
        {d > 0 ? "▲" : d < 0 ? "▼" : "="} {Math.abs(d)}{suffix ? " pontos" : ""} (mês anterior: {previous}{suffix})
      </p>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-sand-200 text-xs text-ink-500"><tr>{head.map((h) => <th key={h} className="py-2 pr-3">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-sand-100 last:border-0">{r.map((c, k) => <td key={k} className="py-2 pr-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
