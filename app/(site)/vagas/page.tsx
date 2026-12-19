"use client";

import { Fragment, useEffect, useState } from "react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobCard } from "@/components/site/JobCard";
import { areas, contracts, levels, modes, type Job } from "@/content/data";
import { useJobs, isPublic } from "@/lib/stores";

const fields = [
  { key: "area", label: "Área", options: areas },
  { key: "modalidade", label: "Modalidade", options: modes },
  { key: "contrato", label: "Contrato", options: contracts },
  { key: "nivel", label: "Nível", options: levels },
] as const;

type Cell = { kind: "vaga"; job: Job } | { kind: "anuncio"; index: number };

/** Põe um anúncio visual depois de cada 7 vagas. */
const VAGAS_POR_ANUNCIO = 7;

function withCardAds(jobs: Job[]): Cell[] {
  const cells: Cell[] = [];
  jobs.forEach((job, i) => {
    cells.push({ kind: "vaga", job });
    if ((i + 1) % VAGAS_POR_ANUNCIO === 0) cells.push({ kind: "anuncio", index: (i + 1) / VAGAS_POR_ANUNCIO - 1 });
  });
  return cells;
}

const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function JobsPage() {
  const { jobs } = useJobs();
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [order, setOrder] = useState("recentes");

  useEffect(() => {
    setFilters(Object.fromEntries(new URLSearchParams(window.location.search)));
  }, []);

  const q = plain(filters.q ?? "");
  const list = jobs
    .filter((j) => isPublic(j))
    .filter((j) => !q || plain(`${j.title} ${j.company} ${j.area}`).includes(q))
    .filter(
      (j) =>
        (!filters.area || j.area === filters.area) &&
        (!filters.modalidade || j.mode === filters.modalidade) &&
        (!filters.contrato || j.contract === filters.contrato) &&
        (!filters.nivel || j.level === filters.nivel),
    )
    .sort((a, b) => (order === "salario" ? b.salary - a.salary : b.createdAt - a.createdAt));

  const set = (key: string, value: string) => setFilters((f) => ({ ...f, [key]: value }));
  const control = "h-11 w-full rounded-[var(--radius-control)] border border-sand-200 bg-paper-raised px-3 text-sm text-ink-900";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl text-ink-900">Vagas abertas</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <label className="text-xs text-ink-700">
          Cargo ou empresa
          <input value={filters.q ?? ""} onChange={(e) => set("q", e.target.value)} className={`${control} mt-1`} />
        </label>
        {fields.map((f) => (
          <label key={f.key} className="text-xs text-ink-700">
            {f.label}
            <select value={filters[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} className={`${control} mt-1`}>
              <option value="">Todas</option>
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p role="status" className="text-ink-700">{list.length} vaga(s) encontrada(s)</p>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setFilters({})} className="text-brand-600 underline">Limpar filtros</button>
          <label className="text-ink-700">
            Ordenar{" "}
            <select value={order} onChange={(e) => setOrder(e.target.value)} className="h-9 rounded-full border border-sand-200 bg-paper-raised px-3">
              <option value="recentes">Mais recentes</option>
              <option value="salario">Maior salário</option>
            </select>
          </label>
        </div>
      </div>
      {list.length === 0 ? (
        <p className="mt-10 text-ink-500">Nenhuma vaga com esses filtros. Tente limpar a busca.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {withCardAds(list).map((cell, i, cells) => (
            <Fragment key={cell.kind === "vaga" ? cell.job.id : `anuncio-${cell.index}`}>
              {cell.kind === "vaga" ? <JobCard job={cell.job} /> : <AdSlot position="cartao" index={cell.index} />}
              {/* banner largo a cada 2 linhas (6 cartões); com menos de 6, um no fim */}
              {(i % 6 === 5 || (cells.length < 6 && i === cells.length - 1)) && (
                <div className="py-2 sm:col-span-2 lg:col-span-3"><AdSlot position="lista" index={Math.floor(i / 6)} /></div>
              )}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
