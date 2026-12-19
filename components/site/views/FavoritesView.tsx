"use client";

import { JobCard } from "@/components/site/JobCard";
import { useLocale } from "@/components/site/LocaleProvider";
import { useFavorites, useJobs, isPublic } from "@/lib/stores";

export function FavoritesView() {
  const { t, href } = useLocale();
  const { jobs } = useJobs();
  const { favorites } = useFavorites();
  const list = jobs.filter((j) => favorites.includes(j.id) && isPublic(j));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl text-ink-900">{t.favorites.title}</h1>
      {list.length === 0 ? (
        <p className="mt-6 text-ink-500">
          {t.favorites.empty} <a href={href("/vagas")} className="text-brand-600 underline">{t.favorites.seeOpen}</a>
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((j) => <JobCard key={j.id} job={j} />)}</div>
      )}
    </div>
  );
}
