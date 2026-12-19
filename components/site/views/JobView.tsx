"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Heart } from "lucide-react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobCard } from "@/components/site/JobCard";
import { useLocale } from "@/components/site/LocaleProvider";
import type { Job } from "@/content/data";
import { addApplication } from "@/lib/crm";
import { countJobClick, withUtm } from "@/lib/jobClicks";
import { siteUrl } from "@/lib/siteUrl";
import { isPublic, jobSalary, jobHasPage, jobSiteApply, markViewed, similarJobs, useFavorites, useJobs, useRecentIds } from "@/lib/stores";

// Link da página da vaga para compartilhar: usa o endereço público do site; sem ele (ex.: rodando local), o endereço aberto no navegador.
function jobPageUrl(path: string) {
  const base = siteUrl.startsWith("http://localhost") ? window.location.origin : siteUrl;
  return `${base}${path}`;
}

export function JobView() {
  const { t, href, value, place, locale } = useLocale();
  const { jobs, ready } = useJobs();
  const { favorites, toggle } = useFavorites();
  const [id, setId] = useState("");
  useEffect(() => setId(new URLSearchParams(window.location.search).get("id") ?? ""), []);
  const job = jobs.find((j) => j.id === id);
  const recentIds = useRecentIds();
  const open = job && isPublic(job);
  // Guarda a vaga atual nas "vistas recentemente" depois de mostrar a lista (que não a inclui).
  useEffect(() => { if (open) markViewed(id); }, [open, id]);

  if (!job || !isPublic(job)) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-ink-700">{ready && id ? t.job.closed : t.job.loading}</p>
        <a href={href("/vagas")} className="mt-4 inline-block text-brand-600 underline">{t.job.seeOpen}</a>
      </div>
    );
  }
  // Vaga sem página própria: leva direto ao anúncio original.
  if (!jobHasPage(job) && job.link) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink-900">{job.title}</h1>
        <p className="mt-2 text-ink-700">{job.company}</p>
        <a href={withUtm(job.link, job.id)} target="_blank" rel="noopener noreferrer" onClick={() => countJobClick(job.id, "saida")} className="mt-6 inline-flex h-11 items-center rounded-full bg-brand-500 px-6 text-sm font-semibold text-white hover:bg-brand-600">{t.job.applyOriginal}</a>
      </div>
    );
  }
  const similar = similarJobs(job, jobs);
  const recent = recentIds
    .filter((x) => x !== job.id)
    .map((x) => jobs.find((j) => j.id === x))
    .filter((j): j is Job => !!j && isPublic(j))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
        <article>
          <p className="text-xs font-medium text-ink-500">
            {value(job.area)} <span className="ml-2 text-ink-500/70">{job.code}</span>
            {job.urgent && <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-600">{t.job.urgent}</span>}
          </p>
          <h1 className="font-display mt-2 text-4xl text-ink-900">{job.title}</h1>
          <p className="mt-2 text-ink-700">{job.company} · {value(job.mode)}{job.location ? ` · ${place(job.location)}` : ""}</p>
          <p className="mt-4 text-2xl font-semibold text-brand-600">{jobSalary(job, locale)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[job.mode, job.schedule, job.contract, job.level].filter((v): v is string => !!v).map((v, i) => <span key={i} className="rounded-full bg-sand-100 px-3 py-1 text-sm text-ink-700">{value(v)}</span>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => toggle(job.id)} aria-pressed={favorites.includes(job.id)} className="inline-flex h-10 items-center gap-2 rounded-full border border-sand-200 px-4 text-sm">
              <Heart className={`size-4 ${favorites.includes(job.id) ? "fill-current text-brand-500" : ""}`} />
              {favorites.includes(job.id) ? t.job.saved : t.job.save}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(t.job.shareText(job.title, job.code, jobPageUrl(href(`/vaga?id=${encodeURIComponent(job.id)}`))))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-sand-200 px-4 text-sm"
            >
              {t.job.shareWhatsApp}
            </a>
          </div>
          {job.description && (
            <>
              <h2 className="font-display mt-8 text-2xl">{t.job.about}</h2>
              <p className="mt-2 whitespace-pre-line text-ink-700">{job.description}</p>
            </>
          )}
          <List title={t.job.requirements} items={job.requirements} />
          <List title={t.job.benefits} items={job.benefits} />
          <div className="mt-8"><AdSlot position="vaga" /></div>
        </article>
        <ApplyForm job={job} />
      </div>
      {/* Abaixo da publicidade: vagas parecidas e as últimas que o navegador abriu. Sem itens, a seção some. */}
      <JobRow title={t.job.similar} jobs={similar} />
      <JobRow title={t.job.recent} jobs={recent} />
    </div>
  );
}

function JobRow({ title, jobs }: { title: string; jobs: Job[] }) {
  if (!jobs.length) return null;
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h2 className="font-display mt-8 text-2xl">{title}</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-700">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </>
  );
}

function ApplyForm({ job }: { job: Job }) {
  const { t, href } = useLocale();
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!jobSiteApply(job) && job.link) {
    return (
      <aside className="h-fit rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft lg:sticky lg:top-20">
        <h2 className="font-display text-2xl">{t.apply.title}</h2>
        <p className="mt-3 text-sm text-ink-700">{t.job.applyOriginalText}</p>
        <a href={withUtm(job.link, job.id)} target="_blank" rel="noopener noreferrer" onClick={() => countJobClick(job.id, "saida")} className="mt-4 flex h-11 items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600">{t.job.applyOriginal}</a>
      </aside>
    );
  }
  const input = "mt-1 h-11 w-full rounded-[var(--radius-control)] border border-sand-200 bg-paper-raised px-3 text-sm text-ink-900";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.site) return; // campo-isca contra robôs
    if (!data.name?.trim()) return setError(t.apply.errName);
    if ((data.phone ?? "").replace(/\D/g, "").length < 10) return setError(t.apply.errPhone);
    if (data.resumeUrl && !/^https?:\/\//i.test(data.resumeUrl)) return setError(t.apply.errResume);
    if (!data.consent) return setError(t.apply.errConsent);
    setBusy(true);
    const result = await addApplication({
      jobId: job.id,
      jobCode: job.code,
      jobTitle: job.title,
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim() || undefined,
      resumeUrl: data.resumeUrl?.trim() || undefined,
      message: data.message?.trim() || undefined,
      source: "site",
      recruiterEmail: job.recruiterEmail,
    });
    setBusy(false);
    if ("error" in result) return setError(result.error);
    setError("");
    setSent(result.application.ticket);
  }

  return (
    <aside className="h-fit rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft lg:sticky lg:top-20">
      <h2 className="font-display text-2xl">{t.apply.title}</h2>
      {sent ? (
        <p role="status" className="mt-4 rounded-[var(--radius-control)] bg-brand-50 p-4 text-sm text-brand-700">
          {t.apply.sent} <strong>{sent}</strong>.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-4 grid gap-3 text-xs text-ink-700">
          <label>{t.apply.name}<input name="name" className={input} /></label>
          <label>{t.apply.phone}<input name="phone" className={input} placeholder={t.apply.phonePlaceholder} /></label>
          <label>{t.apply.email}<input name="email" type="email" className={input} /></label>
          <label>{t.apply.resume}<input name="resumeUrl" type="url" className={input} placeholder="https://" /></label>
          <label>
            {t.apply.message}
            <textarea name="message" rows={3} className="mt-1 w-full rounded-[var(--radius-control)] border border-sand-200 p-3 text-sm" />
          </label>
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <label className="flex gap-2">
            <input type="checkbox" name="consent" className="mt-0.5 size-4" />
            <span>{t.apply.consentBefore} <a href={href("/privacidade")} className="underline">{t.apply.consentLink}</a>.</span>
          </label>
          {error && <p role="alert" className="rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-danger">{error}</p>}
          <button disabled={busy} className="h-11 rounded-full bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">{t.apply.submit}</button>
        </form>
      )}
    </aside>
  );
}
