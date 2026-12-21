"use client";

import { useState } from "react";
import { AdminShell, PageTitle, card, primary } from "@/components/admin/AdminShell";
import { Bars, LocalCountNote, Stat, Table } from "@/components/admin/Reports";
import { TrafficSources } from "@/components/admin/TrafficSources";
import { useApplications } from "@/lib/crm";
import { useJobClicks } from "@/lib/jobClicks";
import {
  EXPIRING_DAYS, countBy, formatDay, isExpiring, jobRows, leftLabel, percent, regionOf, situationLabel, type JobRow, type Situation,
} from "@/lib/relatorios";
import { ARCHIVE_AFTER_DAYS, jobSiteApply, liveSince, useJobs } from "@/lib/stores";

export default function ReportsPage() {
  return <AdminShell active="relatorios" requires="relatorios">{() => <Board />}</AdminShell>;
}

type Filter = Situation | "todas";

function Board() {
  const { jobs, ready } = useJobs("todas");
  const { applications } = useApplications();
  const { of: clicksOf } = useJobClicks();
  const [filter, setFilter] = useState<Filter>("site");
  const [area, setArea] = useState("");

  if (!ready) return null;

  const now = Date.now();
  const rows = jobRows(jobs, clicksOf, applications, now);
  const live = rows.filter((r) => r.situation === "site");
  const archived = rows.filter((r) => r.situation === "arquivo");
  const expiring = live.filter((r) => isExpiring(r.job, now)).sort((a, b) => a.left - b.left);
  const all = rows.reduce((t, r) => ({ card: t.card + r.card, saida: t.saida + r.saida, apps: t.apps + r.applications }), { card: 0, saida: 0, apps: 0 });
  const siteApplyLive = live.filter((r) => jobSiteApply(r.job)).length;
  const notRemote = live.filter((r) => r.job.mode !== "Remoto");

  const shown = rows
    .filter((r) => (filter === "todas" || r.situation === filter) && (!area || r.job.area === area))
    .sort((a, b) => b.card + b.saida - (a.card + a.saida) || a.left - b.left);

  const byArea = countBy(live, (r) => r.job.area).map(({ name, count }) => {
    const of = live.filter((r) => r.job.area === name);
    return [name, count, sum(of, "card"), sum(of, "saida"), sum(of, "applications")];
  });

  const recent = [...applications].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8);

  function csv() {
    const head = ["Código", "Vaga", "Empresa", "Área", "Modalidade", "Local", "Situação", "No ar desde", "Dias restantes", "Cliques no card", "Cliques para candidatura", "Candidaturas pelo site"];
    const lines = [head, ...rows.map((r) => [
      r.job.code, r.job.title, r.job.company, r.job.area, r.job.mode, r.job.location ?? "", situationLabel[r.situation],
      formatDay(liveSince(r.job)), r.situation === "site" ? r.left : "", r.card, r.saida, r.applications,
    ])];
    const text = "﻿" + lines.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `relatorio-vagas-${new Date(now).toISOString().slice(0, 10)}.csv` });
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageTitle title="Relatórios" text="Vagas remotas no site, prazos de 30 dias, cliques e candidaturas, calculados na hora.">
        <button type="button" onClick={csv} className={primary}>Baixar CSV</button>
      </PageTitle>
      <LocalCountNote />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Vagas no site" value={live.length} hint={`Abertas e com até ${ARCHIVE_AFTER_DAYS} dias no ar.`} />
        <Stat label={`Expiram em até ${EXPIRING_DAYS} dias`} value={expiring.length} alert={expiring.length > 0} hint="Saem do site e vão para o arquivo." />
        <Stat
          label="No arquivo"
          value={archived.length}
          alert={archived.length > 0}
          hint={archived.length ? <a href="/admin/arquivo" className="font-semibold text-brand-600 underline">Republicar ou excluir</a> : `Mais de ${ARCHIVE_AFTER_DAYS} dias, aguardando análise.`}
        />
        <Stat label="Cliques no card" value={all.card} hint="Desde o início, neste navegador." />
        <Stat label="Cliques para candidatura" value={all.saida} hint={`Botão que leva ao LinkedIn, ATS ou site da empresa · ${percent(all.saida, all.card)} dos cliques no card.`} />
        <Stat label="Candidaturas pelo site" value={all.apps} hint={`${siteApplyLive} vaga(s) no site recebem pelo formulário.`} />
      </div>

      <TrafficSources />

      <section className={`${card} mt-4`}>
        <h2 className="font-display text-xl">Perto de expirar</h2>
        <p className="text-xs text-ink-500">Vagas no site que saem do ar nos próximos {EXPIRING_DAYS} dias. Depois disso, o superadmin decide no arquivo se republica.</p>
        <Table
          head={["Código", "Vaga", "No ar desde", "Restam", "Cliques"]}
          rows={expiring.map((r) => [r.job.code, title(r), formatDay(liveSince(r.job)), <span key="d" className="font-semibold text-danger">{leftLabel(r.left)}</span>, r.card + r.saida])}
          empty={`Nenhuma vaga sai do site nos próximos ${EXPIRING_DAYS} dias.`}
        />
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="font-display text-xl">Modalidade das vagas no site</h2>
          <p className="text-xs text-ink-500">O site é de vagas remotas. Confira as que não estão marcadas como Remoto.</p>
          <Bars items={countBy(live, (r) => r.job.mode).map((x) => ({ ...x, muted: x.name !== "Remoto" }))} total={live.length} />
          {notRemote.length > 0 && (
            <p className="mt-3 text-xs text-ink-700">
              Para conferir: {notRemote.slice(0, 6).map((r) => `${r.job.code} (${r.job.mode})`).join(", ")}{notRemote.length > 6 ? ` e mais ${notRemote.length - 6}` : ""}.
            </p>
          )}
        </section>
        <section className={card}>
          <h2 className="font-display text-xl">De onde aceitam candidatos</h2>
          <p className="text-xs text-ink-500">Vagas remotas de qualquer país, agrupadas pelo campo Local.</p>
          <Bars items={countBy(live, (r) => regionOf(r.job.location)).map((x) => ({ ...x, muted: x.name === "A confirmar" }))} total={live.length} />
        </section>
      </div>

      <section className={`${card} mt-4`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl">Desempenho por vaga</h2>
            <p className="text-xs text-ink-500">Ordenado pelos cliques. Vaga sem clique pode precisar de título ou destaque melhor.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <select aria-label="Situação" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3">
              <option value="site">No site ({live.length})</option>
              <option value="arquivo">No arquivo ({archived.length})</option>
              <option value="pausada">Pausadas</option>
              <option value="preenchida">Preenchidas</option>
              <option value="todas">Todas ({rows.length})</option>
            </select>
            <select aria-label="Área" value={area} onChange={(e) => setArea(e.target.value)} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3">
              <option value="">Todas as áreas</option>
              {Array.from(new Set(jobs.map((j) => j.area))).sort().map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <Table
          head={["Código", "Vaga", "Situação", "Restam", "Cliques no card", "Para candidatura", "Candidaturas"]}
          rows={shown.map((r) => [
            r.job.code,
            title(r),
            situationLabel[r.situation],
            r.situation === "site" ? leftLabel(r.left) : "–",
            r.card,
            `${r.saida} (${percent(r.saida, r.card)})`,
            jobSiteApply(r.job) ? r.applications : <span key="n" className="text-ink-500">pelo link</span>,
          ])}
          empty="Nenhuma vaga com esse filtro."
        />
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="font-display text-xl">Por área (vagas no site)</h2>
          <Table head={["Área", "Vagas", "Cliques no card", "Para candidatura", "Candidaturas"]} rows={byArea} empty="Nenhuma vaga no site." />
        </section>
        <section className={card}>
          <h2 className="font-display text-xl">Últimas candidaturas pelo site</h2>
          <p className="text-xs text-ink-500">Só vagas com “Recrutamento pelo site” recebem candidaturas aqui. As outras levam ao link de origem.</p>
          <Table
            head={["Quando", "Pessoa", "Vaga"]}
            rows={recent.map((a) => [formatDay(a.createdAt), a.name, `${a.jobCode} · ${a.jobTitle}`])}
            empty="Nenhuma candidatura pelo formulário do site neste navegador."
          />
        </section>
      </div>
    </>
  );
}

const sum = (list: JobRow[], key: "card" | "saida" | "applications") => list.reduce((t, r) => t + r[key], 0);

function title(r: JobRow) {
  return (
    <span key="t">
      <span className="text-ink-900">{r.job.title}</span>
      <span className="block text-xs text-ink-500">{[r.job.company, r.job.mode, r.job.location].filter(Boolean).join(" · ")}</span>
    </span>
  );
}
