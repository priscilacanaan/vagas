"use client";

import { Fragment } from "react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobCard } from "@/components/site/JobCard";
import { cardPosition, linePosition } from "@/content/ads";
import type { Job } from "@/content/data";

type Cell = { kind: "vaga"; job: Job } | { kind: "anuncio"; index: number };

/** Põe um anúncio do tamanho de um cartão depois de cada `every` vagas. */
function withCardAds(jobs: Job[], every: number): Cell[] {
  const cells: Cell[] = [];
  jobs.forEach((job, i) => {
    cells.push({ kind: "vaga", job });
    if ((i + 1) % every === 0) cells.push({ kind: "anuncio", index: (i + 1) / every - 1 });
  });
  return cells;
}

/**
 * Grade de vagas com publicidade:
 * - anúncio visual do tamanho de um cartão depois de cada `jobsPerCardAd` vagas;
 * - banner de linha inteira a cada 2 linhas (6 cartões); com menos de 6 cartões, um banner no fim.
 * Cada linha e cada cartão tem anúncio próprio ("linha1" a "linha9", "cartao1" a "cartao9");
 * sem ele, usa a posição geral ("lista" ou "cartao").
 * O cartão de anúncio aparece sempre: sem anúncio vendido, mostra "Anuncie aqui".
 * Banner de linha sem anúncio some, menos o primeiro, que mostra "Anuncie aqui".
 */
export function JobGrid({ jobs, jobsPerCardAd = 7 }: { jobs: Job[]; jobsPerCardAd?: number }) {
  const cells = withCardAds(jobs, jobsPerCardAd);
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cells.map((cell, i) => (
        <Fragment key={cell.kind === "vaga" ? cell.job.id : `anuncio-${cell.index}`}>
          {cell.kind === "vaga" ? <JobCard job={cell.job} /> : <AdSlot position={cardPosition(cell.index)} fallback="cartao" index={cell.index} />}
          {(i % 6 === 5 || (cells.length < 6 && i === cells.length - 1)) && (
            <div className="py-2 empty:hidden sm:col-span-2 lg:col-span-3"><AdSlot position={linePosition(Math.floor(i / 6))} fallback="lista" index={Math.floor(i / 6)} placeholder={i === 5 || cells.length < 6} /></div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
