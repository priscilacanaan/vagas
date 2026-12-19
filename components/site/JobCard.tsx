"use client";

import { Heart } from "lucide-react";
import type { Job } from "@/content/data";
import { useLocale } from "@/components/site/LocaleProvider";
import { countJobClick } from "@/lib/jobClicks";
import { formatSalary, jobTarget, useFavorites } from "@/lib/stores";

export function JobCard({ job }: { job: Job }) {
  const { favorites, toggle } = useFavorites();
  const saved = favorites.includes(job.id);
  const { t, href, value, place, locale } = useLocale();
  const target = jobTarget(job, href("/vaga"));
  return (
    <article className="relative flex flex-col rounded-[var(--radius-card)] bg-paper-raised p-5 shadow-soft transition hover:shadow-lift">
      <button
        type="button"
        onClick={() => toggle(job.id)}
        aria-pressed={saved}
        aria-label={saved ? t.job.unsaveAria(job.title) : t.job.saveAria(job.title)}
        className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full text-brand-500 hover:bg-brand-50"
      >
        <Heart className={`size-5 ${saved ? "fill-current" : ""}`} />
      </button>
      <p className="pr-10 text-xs uppercase tracking-[0.14em] text-ink-500">{value(job.area)}</p>
      <h3 className="font-display mt-1 pr-10 text-xl text-ink-900">
        <a
          href={target.href}
          target={target.external ? "_blank" : undefined}
          rel={target.external ? "noopener noreferrer" : undefined}
          onClick={() => countJobClick(job.id, "card")}
          onAuxClick={(e) => e.button === 1 && countJobClick(job.id, "card")}
          className="after:absolute after:inset-0"
        >
          {job.title}
        </a>
      </h3>
      <p className="mt-1 text-sm text-ink-700">{job.company}</p>
      {job.location && <p className="mt-2 text-sm text-ink-500">{place(job.location)}</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[job.mode, job.contract, job.level].filter((t, i, all) => all.indexOf(t) === i).map((v) => (
          <span key={v} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-700">{value(v)}</span>
        ))}
      </div>
      <p className="mt-auto pt-4 font-semibold text-brand-600">{formatSalary(job.salary, locale)}</p>
    </article>
  );
}
