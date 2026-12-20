"use client";

import { useState } from "react";
import { Globe2, Heart } from "lucide-react";
import type { Job } from "@/content/data";
import { useLocale } from "@/components/site/LocaleProvider";
import { countJobClick } from "@/lib/jobClicks";
import { jobSalary, jobTarget, markViewed, useFavorites } from "@/lib/stores";

/** Valores que só dizem que a informação falta: não viram etiqueta no cartão. */
const unknown = new Set(["A confirmar", "Não informado"]);

export function JobCard({ job }: { job: Job }) {
  const { favorites, toggle } = useFavorites();
  const saved = favorites.includes(job.id);
  const [pop, setPop] = useState(false);
  const { t, href, value, place, locale } = useLocale();
  const target = jobTarget(job, href("/vaga"));
  const tags = [job.mode, job.schedule, job.contract, job.level].filter((v, i, all): v is string => !!v && !unknown.has(v) && all.indexOf(v) === i);
  return (
    <article className="relative flex flex-col rounded-[var(--radius-card)] bg-paper-raised p-5 shadow-soft card-hover group/card">
      <button
        type="button"
        onClick={() => { if (!saved) setPop(true); toggle(job.id); }}
        aria-pressed={saved}
        aria-label={saved ? t.job.unsaveAria(job.title) : t.job.saveAria(job.title)}
        className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full text-brand-500 transition-colors hover:bg-brand-50 active:bg-brand-100"
      >
        <Heart className={`size-5 ${saved ? "fill-current" : ""} ${pop ? "heart-pop" : ""}`} onAnimationEnd={() => setPop(false)} />
      </button>
      <p className="pr-10 text-xs font-medium text-ink-500">
        {value(job.area)}
        {job.urgent && <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-600">{t.job.urgent}</span>}
      </p>
      <h3 className="card-move font-display mt-1 pr-10 text-xl leading-snug text-ink-900">
        <a
          href={target.href}
          target={target.external ? "_blank" : undefined}
          rel={target.external ? "noopener noreferrer" : undefined}
          onClick={() => { countJobClick(job.id, "card"); markViewed(job.id); }}
          onAuxClick={(e) => { if (e.button === 1) { countJobClick(job.id, "card"); markViewed(job.id); } }}
          className="after:absolute after:inset-0"
        >
          {job.title}
        </a>
      </h3>
      <p className="mt-1 text-sm text-ink-700">{job.company}</p>
      {/* O que mais importa numa vaga remota "anywhere": de onde a empresa aceita candidatos. */}
      <div className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-control)] bg-accent-50 px-3 py-2.5">
        <Globe2 className="mt-0.5 size-4 shrink-0 text-accent-600 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover/card:rotate-[25deg]" aria-hidden />
        <p className="text-sm leading-tight">
          <span className="block text-xs text-ink-500">{t.job.acceptsFrom}</span>
          <span className="font-semibold text-ink-900">{job.location ? place(job.location) : value("A confirmar")}</span>
        </p>
      </div>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((v) => (
            <span key={v} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-700">{value(v)}</span>
          ))}
        </div>
      )}
      <p className={`mt-auto pt-4 text-sm ${job.salary ? "font-semibold text-ink-900" : "text-ink-500"}`}>{jobSalary(job, locale)}</p>
    </article>
  );
}
