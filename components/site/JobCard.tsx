"use client";

import { Heart } from "lucide-react";
import type { Job } from "@/content/data";
import { formatSalary, useFavorites } from "@/lib/stores";

export function JobCard({ job }: { job: Job }) {
  const { favorites, toggle } = useFavorites();
  const saved = favorites.includes(job.id);
  return (
    <article className="relative flex flex-col rounded-[var(--radius-card)] bg-paper-raised p-5 shadow-soft transition hover:shadow-lift">
      <button
        type="button"
        onClick={() => toggle(job.id)}
        aria-pressed={saved}
        aria-label={saved ? `Remover ${job.title} das salvas` : `Salvar ${job.title}`}
        className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full text-brand-500 hover:bg-brand-50"
      >
        <Heart className={`size-5 ${saved ? "fill-current" : ""}`} />
      </button>
      <p className="pr-10 text-xs uppercase tracking-[0.14em] text-ink-500">{job.area}</p>
      <h3 className="font-display mt-1 pr-10 text-xl text-ink-900">
        <a href={job.link || `/vaga?id=${job.id}`} target={job.link ? "_blank" : undefined} rel={job.link ? "noopener noreferrer" : undefined} className="after:absolute after:inset-0">{job.title}</a>
      </h3>
      <p className="mt-1 text-sm text-ink-700">{job.company}</p>
      <p className="mt-2 inline-flex items-center gap-1 text-sm text-ink-500">
        {job.mode}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[job.mode, job.contract, job.level].filter((t, i, all) => all.indexOf(t) === i).map((t) => (
          <span key={t} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-700">{t}</span>
        ))}
      </div>
      <p className="mt-auto pt-4 font-semibold text-brand-600">{formatSalary(job.salary)}</p>
    </article>
  );
}
