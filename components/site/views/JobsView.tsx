"use client";

import { useEffect, useState } from "react";
import { JobGrid } from "@/components/site/JobGrid";
import { useLocale } from "@/components/site/LocaleProvider";
import { areas, contracts, levels, modes } from "@/content/data";
import { useJobs, isPublic } from "@/lib/stores";

const fields = [
  { key: "area", label: "area", options: areas },
  { key: "modalidade", label: "mode", options: modes },
  { key: "contrato", label: "contract", options: contracts },
  { key: "nivel", label: "level", options: levels },
] as const;

const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function JobsView() {
  const { t, value } = useLocale();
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
      <h1 className="font-display text-3xl text-ink-900">{t.jobs.title}</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <label className="text-xs text-ink-700">
          {t.jobs.query}
          <input value={filters.q ?? ""} onChange={(e) => set("q", e.target.value)} className={`${control} mt-1`} />
        </label>
        {fields.map((f) => (
          <label key={f.key} className="text-xs text-ink-700">
            {t.jobs[f.label]}
            <select value={filters[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} className={`${control} mt-1`}>
              <option value="">{t.jobs.all}</option>
              {f.options.map((o) => <option key={o} value={o}>{value(o)}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p role="status" className="text-ink-700">{t.jobs.found(list.length)}</p>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setFilters({})} className="text-brand-600 underline">{t.jobs.clear}</button>
          <label className="text-ink-700">
            {t.jobs.sort}{" "}
            <select value={order} onChange={(e) => setOrder(e.target.value)} className="h-9 rounded-full border border-sand-200 bg-paper-raised px-3">
              <option value="recentes">{t.jobs.newest}</option>
              <option value="salario">{t.jobs.highestSalary}</option>
            </select>
          </label>
        </div>
      </div>
      {list.length === 0 ? (
        <p className="mt-10 text-ink-500">{t.jobs.empty}</p>
      ) : (
        <JobGrid jobs={list} />
      )}
    </div>
  );
}
