"use client";

import { JobCard } from "@/components/site/JobCard";
import { useFavorites, useJobs, isPublic } from "@/lib/stores";

export default function FavoritesPage() {
  const { jobs } = useJobs();
  const { favorites } = useFavorites();
  const list = jobs.filter((j) => favorites.includes(j.id) && isPublic(j));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl text-ink-900">Vagas salvas</h1>
      {list.length === 0 ? (
        <p className="mt-6 text-ink-500">
          Você ainda não salvou vagas. <a href="/vagas" className="text-brand-600 underline">Ver vagas abertas</a>
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((j) => <JobCard key={j.id} job={j} />)}</div>
      )}
    </div>
  );
}
