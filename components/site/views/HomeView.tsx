"use client";

import { ArrowRight, Search } from "lucide-react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobGrid } from "@/components/site/JobGrid";
import { useLocale } from "@/components/site/LocaleProvider";
import { areas } from "@/content/data";
import { useJobs, isPublic } from "@/lib/stores";

export function HomeView() {
  const { t, href, value } = useLocale();
  const { jobs } = useJobs();
  const open = jobs.filter((j) => isPublic(j));
  // 21 espaços no total (pedido da Priscila): 19 vagas + 2 anúncios do tamanho de um cartão (a JobGrid põe um a cada 7 vagas). Primeiro as vagas marcadas como destaque, depois as mais recentes.
  const featured = [...open.filter((j) => j.highlight), ...open.filter((j) => !j.highlight).sort((a, b) => b.createdAt - a.createdAt)].slice(0, 19);

  return (
    <>
      <section className="hero-glow bg-night-900 px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="hero-focus font-display text-4xl md:text-6xl">
            {t.home.heroBefore}<em className="text-accent-300">{t.home.heroEm}</em>{t.home.heroAfter}
          </h1>
          <p className="hero-focus mx-auto mt-5 max-w-2xl text-lg text-white/80" style={{ "--d": "120ms" } as React.CSSProperties}>{t.home.heroSubtitle}</p>
          <a href={href("/blog")} className="hero-focus group btn-press shadow-button-accent mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent-300 px-7 font-semibold text-night-900 hover:bg-white" style={{ "--d": "220ms" } as React.CSSProperties}>
            {t.home.heroCta} <ArrowRight className="size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1" />
          </a>
          <p className="hero-focus mt-6 text-sm text-white/70" style={{ "--d": "300ms" } as React.CSSProperties}>
            <span className="live-dot mr-2 align-middle" aria-hidden />{t.home.openCount(open.length)}
          </p>
          <form style={{ "--d": "380ms" } as React.CSSProperties} action={href("/vagas")} className="hero-focus search-float mt-8 grid gap-2 rounded-[1.5rem] bg-paper-raised p-3 text-left md:grid-cols-[1fr_12rem_12rem_auto]">
            <label className="sr-only" htmlFor="q">{t.home.searchPlaceholder}</label>
            <input id="q" name="q" placeholder={t.home.searchPlaceholder} className="h-12 rounded-full border border-sand-200 px-4 text-ink-900 transition-colors focus:border-brand-500 focus:outline-none" />
            <label className="sr-only" htmlFor="area">{t.home.area}</label>
            <select id="area" name="area" className="h-12 rounded-full border border-sand-200 bg-paper-raised px-3 text-ink-900">
              <option value="">{t.home.allAreas}</option>
              {areas.map((a) => <option key={a} value={a}>{value(a)}</option>)}
            </select>
            <button className="btn-press shadow-button inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600">
              <Search className="size-4" /> {t.home.search}
            </button>
          </form>
        </div>
      </section>

      <div className="px-4 pt-8 empty:hidden"><AdSlot position="home" placeholder={false} /></div>

      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="destaques">
        <div className="flex items-end justify-between gap-4">
          <h2 id="destaques" className="font-display text-3xl text-ink-900">{t.home.featured}</h2>
          <a href={href("/vagas")} className="group inline-flex items-center gap-1 text-sm font-medium text-brand-600 underline underline-offset-4">{t.home.seeAll} <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden /></a>
        </div>
        {/* 21 espaços (19 vagas), com um anúncio visual a cada 7 (igual à lista de vagas) e banner a cada 2 linhas */}
        <JobGrid jobs={featured} />
      </section>

      <section className="mx-auto max-w-6xl px-4" aria-labelledby="areas">
        <h2 id="areas" className="font-display text-2xl text-ink-900">{t.home.byArea}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {areas.map((a) => (
            <li key={a}>
              <a href={`${href("/vagas")}?area=${encodeURIComponent(a)}`} className="btn-press inline-block rounded-full border border-sand-200 bg-paper-raised px-4 py-2 text-sm text-ink-900 shadow-soft transition-[border-color,box-shadow] duration-200 hover:border-brand-500 hover:shadow-lift">
                {value(a)} ({open.filter((j) => j.area === a).length})
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
