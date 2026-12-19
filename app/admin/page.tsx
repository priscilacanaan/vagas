"use client";

import { useState, type FormEvent } from "react";
import { AdminShell, Dialog, PageTitle, card, field, ghost, primary } from "@/components/admin/AdminShell";
import { can } from "@/content/admin";
import { areas, contracts, jobStatusLabels, levels, modes, type Job, type JobStatus } from "@/content/data";
import { ImportLocalData } from "@/components/admin/ImportLocalData";
import { clicksLabel, useJobClicks } from "@/lib/jobClicks";
import { ARCHIVE_AFTER_DAYS, isArchived, isPublic, jobHasPage, jobSalary, jobSiteApply, nextJobCode, useJobs, type Session } from "@/lib/stores";

const formatStamp = (t: number) =>
  new Date(t).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

export default function JobsAdminPage() {
  return <AdminShell active="vagas">{(s) => <Board session={s} />}</AdminShell>;
}

function Board({ session }: { session: Session }) {
  const { jobs, error, upsert, remove } = useJobs("todas");
  const { of: clicksOf, total: clicksTotal } = useJobClicks();
  const [editing, setEditing] = useState<Job | "nova" | null>(null);
  const [search, setSearch] = useState("");
  const editable = can(session.role, "vagas.editar");
  const archived = jobs.filter((j) => isArchived(j)).length;
  const list = jobs.filter((j) => !isArchived(j) && `${j.title} ${j.code} ${j.company}`.toLowerCase().includes(search.toLowerCase()));
  const allClicks = clicksTotal(jobs.map((j) => j.id));

  return (
    <>
      <PageTitle title="Vagas" text="Cadastre, destaque e acompanhe as vagas publicadas no site.">
        {editable && <button type="button" onClick={() => setEditing("nova")} className={primary}>Nova vaga</button>}
      </PageTitle>
      {session.role === "Superadmin" && <ImportLocalData />}
      {error && <p role="alert" className="mt-4 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
      {archived > 0 && (
        <p className="mt-4 text-sm text-ink-700">
          {archived} vaga(s) com mais de {ARCHIVE_AFTER_DAYS} dias saíram do site e estão no arquivo
          {can(session.role, "vagas.arquivo") ? <> · <a href="/admin/arquivo" className="font-semibold text-brand-600 underline">Analisar no arquivo</a></> : ", aguardando análise do superadmin"}.
        </p>
      )}
      <p className="mt-4 text-sm text-ink-700">
        <span className="font-semibold text-ink-900">Cliques nas vagas:</span> {clicksLabel(allClicks)}.{" "}
        <span className="text-ink-500">Links de saída levam UTM utm_source=vagas_remotas_online, utm_medium=card_vaga e utm_campaign com o id da vaga.</span>
      </p>
      <input aria-label="Buscar vaga" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por cargo, código ou empresa" className={`${field} mt-6 max-w-md`} />
      <ul className="mt-5 space-y-3">
        {list.map((j) => (
          <li key={j.id} className={`${card} flex flex-wrap items-center gap-3`}>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-500">{j.code} · {j.company} · incluída em {formatStamp(j.createdAt)}</p>
              <p className="font-display text-lg text-ink-900">
                {jobHasPage(j) && isPublic(j) ? (
                  <a href={`/vaga?id=${j.id}`} target="_blank" rel="noopener noreferrer" title="Abrir a página da vaga em nova aba" className="underline decoration-sand-200 underline-offset-4 hover:text-brand-600 hover:decoration-brand-600">
                    {j.title}
                    <span className="sr-only"> (abre a página da vaga em nova aba)</span>
                  </a>
                ) : (
                  j.title
                )}
              </p>
              <p className="text-sm text-ink-700">
                {jobSalary(j)} · {jobHasPage(j) ? `Card abre a página da vaga · candidatura ${jobSiteApply(j) ? "pelo site" : "pelo link"}` : j.link ? "Card abre o anúncio original" : "Sem página e sem link"}
              </p>
              <p className="text-xs text-ink-500">{clicksLabel(clicksOf(j.id))}</p>
            </div>
            {editable && (
              <>
                <select aria-label={`Status de ${j.title}`} value={j.status} onChange={(e) => upsert({ ...j, status: e.target.value as JobStatus })} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3 text-sm">
                  {Object.entries(jobStatusLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <button type="button" aria-pressed={!!j.highlight} onClick={() => upsert({ ...j, highlight: !j.highlight })} className={ghost}>{j.highlight ? "Em destaque" : "Destacar"}</button>
                <button
                  type="button"
                  aria-pressed={jobHasPage(j)}
                  disabled={jobHasPage(j) && !j.link}
                  title={jobHasPage(j) && !j.link ? "Sem link de destino, a vaga precisa da página própria" : undefined}
                  onClick={() => upsert({ ...j, hasPage: !jobHasPage(j) })}
                  className={`${ghost} disabled:opacity-40`}
                >
                  Página: {jobHasPage(j) ? "Sim" : "Não"}
                </button>
                <button type="button" onClick={() => setEditing(j)} className={ghost}>Editar</button>
              </>
            )}
            {can(session.role, "vagas.excluir") && (
              <button type="button" onClick={() => window.confirm(`Excluir a vaga ${j.title}?`) && remove(j.id)} className={`${ghost} text-danger`}>Excluir</button>
            )}
          </li>
        ))}
      </ul>
      {editing && (
        <Editor
          job={editing === "nova" ? undefined : editing}
          code={nextJobCode(jobs)}
          onClose={() => setEditing(null)}
          onSave={(j) => { upsert(j); setEditing(null); }}
        />
      )}
    </>
  );
}

function Editor({ job, code, onClose, onSave }: { job?: Job; code: string; onClose: () => void; onSave: (j: Job) => void }) {
  const [error, setError] = useState("");
  // Vaga nova cadastrada à mão: com página própria por padrão.
  const [hasPage, setHasPage] = useState(job ? jobHasPage(job) : true);
  const [siteApply, setSiteApply] = useState(job ? jobSiteApply(job) : true);
  const [urgent, setUrgent] = useState(job?.urgent ?? false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!d.title.trim() || !d.company.trim()) return setError("Preencha cargo e empresa.");
    const link = (d.link ?? "").trim();
    if (link && !/^https?:\/\//i.test(link)) return setError("O link de destino precisa começar com http:// ou https://.");
    if (!hasPage && !link) return setError("Sem página da vaga, informe o link de destino para o card abrir.");
    if (hasPage && !siteApply && !link) return setError("Sem recrutamento pelo site, informe o link do LinkedIn, ATS ou site da empresa.");
    if (hasPage && !(d.description ?? "").trim()) return setError("Com página da vaga, escreva a descrição que vai aparecer nela.");
    const salary = Math.max(0, Number(d.salary) || 0);
    const salaryMax = Math.max(0, Number(d.salaryMax) || 0);
    if (salaryMax && salaryMax <= salary) return setError("O fim da faixa salarial precisa ser maior que o salário inicial.");
    const lines = (t: string) => t.split("\n").map((x) => x.trim()).filter(Boolean);
    onSave({
      id: job?.id ?? `v${Date.now()}`,
      code: job?.code ?? code,
      createdAt: job?.createdAt ?? Date.now(),
      status: job?.status ?? "aberta",
      highlight: job?.highlight,
      republishedAt: job?.republishedAt,
      recruiterEmail: job?.recruiterEmail,
      title: d.title.trim(), company: d.company.trim(), area: d.area, level: d.level, mode: d.mode, contract: d.contract,
      location: (d.location ?? "").trim() || undefined,
      salary, salaryMax: salaryMax || undefined, schedule: (d.schedule ?? "").trim() || undefined, urgent: urgent || undefined,
      description: (d.description ?? "").trim(), link: link || undefined, hasPage, siteApply: hasPage ? siteApply : false,
      requirements: lines(d.requirements), benefits: lines(d.benefits),
    });
  }

  const select = (name: string, label: string, options: readonly string[], value?: string) => (
    <label className="text-xs text-ink-700">
      {label}
      <select name={name} defaultValue={value ?? options[0]} className={`${field} mt-1`}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
  const text = (name: string, label: string, value?: string | number, type = "text") => (
    <label className="text-xs text-ink-700">{label}<input name={name} type={type} defaultValue={value} className={`${field} mt-1`} /></label>
  );
  const area = (name: string, label: string, value?: string) => (
    <label className="text-xs text-ink-700 sm:col-span-2">
      {label}
      <textarea name={name} rows={3} defaultValue={value} className="mt-1 w-full rounded-[var(--radius-control)] border border-sand-200 p-3 text-sm" />
    </label>
  );

  return (
    <Dialog title={job ? `Editar ${job.code}` : "Nova vaga"} onClose={onClose}>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        {text("title", "Cargo", job?.title)}
        {text("company", "Empresa", job?.company)}
        {text("location", "Local (ex.: Brasil, São Paulo)", job?.location)}
        <Toggle
          label="Página da vaga no site"
          on={hasPage}
          onChange={setHasPage}
          hint={hasPage ? "Sim: o card abre uma página com a descrição, requisitos e benefícios." : "Não: o card abre direto o link de destino."}
        />
        {hasPage && (
          <Toggle
            label="Recrutamento pelo site"
            on={siteApply}
            onChange={setSiteApply}
            hint={siteApply ? "Sim: a página mostra o formulário de candidatura do site." : "Não: a página descreve a vaga e o botão leva ao link (LinkedIn, ATS ou site da empresa)."}
          />
        )}
        {text("link", !hasPage ? "Link de destino (obrigatório sem página)" : siteApply ? "Link do anúncio original (opcional)" : "Link de candidatura: LinkedIn, ATS ou site (obrigatório)", job?.link, "url")}
        {select("area", "Área", areas, job?.area)}
        {select("level", "Nível", levels, job?.level)}
        {select("mode", "Modalidade", modes, job?.mode)}
        {select("contract", "Contrato", contracts, job?.contract)}
        {text("salary", "Salário mensal (0 = a combinar; com faixa, o valor inicial)", job?.salary ?? 0, "number")}
        {text("salaryMax", "Fim da faixa salarial (opcional)", job?.salaryMax, "number")}
        {text("schedule", "Jornada (opcional, ex.: Meio período · 4h por dia)", job?.schedule)}
        <Toggle label="Contratação urgente" on={urgent} onChange={setUrgent} hint={urgent ? "Sim: a vaga mostra a etiqueta “Contratação urgente”." : "Não: sem etiqueta de urgência."} />
        {area("description", hasPage ? "Descrição (aparece na página da vaga)" : "Descrição (opcional)", job?.description)}
        {area("requirements", "Requisitos (um por linha)", job?.requirements.join("\n"))}
        {area("benefits", "Benefícios (um por linha)", job?.benefits.join("\n"))}
        {error && <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>}
        <button className={`${primary} sm:col-span-2`}>Salvar vaga</button>
      </form>
    </Dialog>
  );
}

function Toggle({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[var(--radius-control)] border border-sand-200 p-3 sm:col-span-2">
      <div className="text-xs text-ink-700">
        <p className="font-semibold text-ink-900">{label}</p>
        <p className="mt-0.5">{hint}</p>
      </div>
      <span className="ml-auto text-sm font-semibold text-ink-900">{on ? "Sim" : "Não"}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-brand-500" : "bg-sand-200"}`}
      >
        <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );
}
