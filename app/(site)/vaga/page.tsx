"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Heart } from "lucide-react";
import { AdSlot } from "@/components/site/AdSlot";
import { JobCard } from "@/components/site/JobCard";
import type { Job } from "@/content/data";
import { addApplication } from "@/lib/crm";
import { formatSalary, useFavorites, useJobs } from "@/lib/stores";

export default function JobPage() {
  const { jobs, ready } = useJobs();
  const { favorites, toggle } = useFavorites();
  const [id, setId] = useState("");
  useEffect(() => setId(new URLSearchParams(window.location.search).get("id") ?? ""), []);
  const job = jobs.find((j) => j.id === id);

  if (!job || job.status !== "aberta") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-ink-700">{ready && id ? "Esta vaga não está mais aberta." : "Carregando vaga…"}</p>
        <a href="/vagas" className="mt-4 inline-block text-brand-600 underline">Ver vagas abertas</a>
      </div>
    );
  }
  const similar = jobs.filter((j) => j.id !== job.id && j.status === "aberta" && j.area === job.area).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
        <article>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-500">{job.code} · {job.area}</p>
          <h1 className="font-display mt-2 text-4xl text-ink-900">{job.title}</h1>
          <p className="mt-2 text-ink-700">{job.company} · {job.mode}</p>
          <p className="mt-4 text-2xl font-semibold text-brand-600">{formatSalary(job.salary)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[job.mode, job.contract, job.level].map((t, i) => <span key={i} className="rounded-full bg-sand-100 px-3 py-1 text-sm text-ink-700">{t}</span>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => toggle(job.id)} aria-pressed={favorites.includes(job.id)} className="inline-flex h-10 items-center gap-2 rounded-full border border-sand-200 px-4 text-sm">
              <Heart className={`size-4 ${favorites.includes(job.id) ? "fill-current text-brand-500" : ""}`} />
              {favorites.includes(job.id) ? "Vaga salva" : "Salvar vaga"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Vaga: ${job.title} na ${job.company}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-sand-200 px-4 text-sm"
            >
              Compartilhar no WhatsApp
            </a>
          </div>
          {job.description && (
            <>
              <h2 className="font-display mt-8 text-2xl">Sobre a vaga</h2>
              <p className="mt-2 text-ink-700">{job.description}</p>
            </>
          )}
          <List title="Requisitos" items={job.requirements} />
          <List title="Benefícios" items={job.benefits} />
          <div className="mt-8"><AdSlot position="vaga" /></div>
        </article>
        <ApplyForm job={job} />
      </div>
      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl">Vagas parecidas</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">{similar.map((j) => <JobCard key={j.id} job={j} />)}</div>
        </section>
      )}
    </div>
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
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  const input = "mt-1 h-11 w-full rounded-[var(--radius-control)] border border-sand-200 bg-paper-raised px-3 text-sm text-ink-900";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.site) return; // campo-isca contra robôs
    if (!data.name?.trim()) return setError("Informe seu nome.");
    if ((data.phone ?? "").replace(/\D/g, "").length < 10) return setError("Informe um telefone com DDD.");
    if (data.resumeUrl && !/^https?:\/\//i.test(data.resumeUrl)) return setError("O link do currículo precisa começar com http.");
    if (!data.consent) return setError("Marque o consentimento para enviar.");
    const a = addApplication({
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
    setError("");
    setSent(a.ticket);
  }

  return (
    <aside className="h-fit rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft lg:sticky lg:top-20">
      <h2 className="font-display text-2xl">Candidatar-se</h2>
      {sent ? (
        <p role="status" className="mt-4 rounded-[var(--radius-control)] bg-brand-50 p-4 text-sm text-brand-700">
          Candidatura enviada. Seu número de atendimento é <strong>{sent}</strong>.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-4 grid gap-3 text-xs text-ink-700">
          <label>Nome completo<input name="name" className={input} /></label>
          <label>Telefone / WhatsApp<input name="phone" className={input} placeholder="(91) 90000-0000" /></label>
          <label>E-mail (opcional)<input name="email" type="email" className={input} /></label>
          <label>Link do currículo ou perfil (opcional)<input name="resumeUrl" type="url" className={input} placeholder="https://" /></label>
          <label>
            Por que esta vaga? (opcional)
            <textarea name="message" rows={3} className="mt-1 w-full rounded-[var(--radius-control)] border border-sand-200 p-3 text-sm" />
          </label>
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <label className="flex gap-2">
            <input type="checkbox" name="consent" className="mt-0.5 size-4" />
            <span>Autorizo o uso destes dados para o processo seletivo, conforme a <a href="/privacidade" className="underline">política de privacidade</a>.</span>
          </label>
          {error && <p role="alert" className="rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-danger">{error}</p>}
          <button className="h-11 rounded-full bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600">Enviar candidatura</button>
        </form>
      )}
    </aside>
  );
}
