"use client";

import { Fragment } from "react";
import { Search } from "lucide-react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobCard } from "@/components/site/JobCard";
import { areas } from "@/content/data";
import { useJobs, isPublic } from "@/lib/stores";

export default function Home() {
  const { jobs } = useJobs();
  const open = jobs.filter((j) => isPublic(j));
  const featured = open.filter((j) => j.highlight).slice(0, 6);

  return (
    <>
      <section className="bg-night-900 px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-4xl md:text-6xl">
            Seu próximo trabalho <em className="text-accent-300">remoto</em>
          </h1>
          <p className="mt-4 text-white/70">{open.length} vagas abertas, cada uma com o local onde aceita candidatos</p>
          <form action="/vagas" className="mt-8 grid gap-2 rounded-[1.5rem] bg-paper-raised p-3 text-left md:grid-cols-[1fr_12rem_12rem_auto]">
            <label className="sr-only" htmlFor="q">Cargo ou empresa</label>
            <input id="q" name="q" placeholder="Cargo ou empresa" className="h-12 rounded-full border border-sand-200 px-4 text-ink-900" />
            <label className="sr-only" htmlFor="area">Área</label>
            <select id="area" name="area" className="h-12 rounded-full border border-sand-200 bg-paper-raised px-3 text-ink-900">
              <option value="">Todas as áreas</option>
              {areas.map((a) => <option key={a}>{a}</option>)}
            </select>
            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600">
              <Search className="size-4" /> Buscar
            </button>
          </form>
        </div>
      </section>

      <div className="px-4 pt-8"><AdSlot position="home" /></div>

      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="destaques">
        <div className="flex items-end justify-between gap-4">
          <h2 id="destaques" className="font-display text-3xl text-ink-900">Vagas em destaque</h2>
          <a href="/vagas" className="text-sm font-medium text-brand-600 underline">Ver todas</a>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((j, i) => (
            <Fragment key={j.id}>
              <JobCard job={j} />
              {i === 2 && featured.length > 3 && (
                <div className="py-2 sm:col-span-2 lg:col-span-3"><AdSlot position="lista" index={1} /></div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4" aria-labelledby="areas">
        <h2 id="areas" className="font-display text-2xl text-ink-900">Busque por área</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {areas.map((a) => (
            <li key={a}>
              <a href={`/vagas?area=${encodeURIComponent(a)}`} className="inline-block rounded-full border border-sand-200 bg-paper-raised px-4 py-2 text-sm text-ink-900 hover:border-brand-500">
                {a} ({open.filter((j) => j.area === a).length})
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
