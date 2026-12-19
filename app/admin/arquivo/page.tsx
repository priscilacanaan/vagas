"use client";

import { useState } from "react";
import { AdminShell, PageTitle, card, field, ghost, primary } from "@/components/admin/AdminShell";
import { ARCHIVE_AFTER_DAYS, daysLive, formatSalary, isArchived, liveSince, useJobs } from "@/lib/stores";

const formatDate = (t: number) => new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "America/Sao_Paulo" });

export default function ArchivePage() {
  return <AdminShell active="arquivo" requires="vagas.arquivo">{() => <ArchiveList />}</AdminShell>;
}

function ArchiveList() {
  const { jobs, upsert, remove } = useJobs();
  const [search, setSearch] = useState("");
  const archived = jobs
    .filter((j) => isArchived(j) && `${j.title} ${j.code} ${j.company}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => liveSince(a) - liveSince(b));

  return (
    <>
      <PageTitle
        title="Arquivo"
        text={`Vagas com mais de ${ARCHIVE_AFTER_DAYS} dias saem do site sozinhas e ficam aqui para análise. Republique as que continuam abertas (ganham mais ${ARCHIVE_AFTER_DAYS} dias) e exclua as que encerraram.`}
      />
      <input aria-label="Buscar no arquivo" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por cargo, código ou empresa" className={`${field} mt-6 max-w-md`} />
      {archived.length === 0 ? (
        <p className={`${card} mt-5 text-sm text-ink-500`}>Nenhuma vaga no arquivo. As vagas aparecem aqui quando passam de {ARCHIVE_AFTER_DAYS} dias no site.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {archived.map((j) => (
            <li key={j.id} className={`${card} flex flex-wrap items-center gap-3`}>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-ink-500">
                  {j.code} · {j.company} · incluída em {formatDate(j.createdAt)}
                  {j.republishedAt ? ` · republicada em ${formatDate(j.republishedAt)}` : ""} · {daysLive(j)} dias
                </p>
                <p className="font-display text-lg text-ink-900">{j.title}</p>
                <p className="text-sm text-ink-700">{formatSalary(j.salary)}</p>
                {j.link && <a href={j.link} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-600 underline">Conferir anúncio original</a>}
              </div>
              <button type="button" onClick={() => upsert({ ...j, republishedAt: Date.now() })} className={primary}>Republicar</button>
              <button type="button" onClick={() => window.confirm(`Excluir a vaga ${j.title}?`) && remove(j.id)} className={`${ghost} text-danger`}>Excluir</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
