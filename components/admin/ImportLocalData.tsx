"use client";

import { useEffect, useState } from "react";
import { card, ghost, primary } from "@/components/admin/AdminShell";
import { sendJson } from "@/lib/remoteStore";

// Antes do banco, tudo ficava no navegador (localStorage). Este cartão aparece para o superadmin
// quando este navegador ainda tem esses dados, e envia tudo ao banco. Apertar de novo não duplica.
const KEYS = {
  jobs: "vb-vagas-v4",
  pipeline: "vr-pipeline-v1",
  applications: "vb-candidaturas-v2",
  ads: "vb-anuncios-v3",
  adsense: "vb-adsense-v1",
  clicks: "vr-cliques-vagas-v1",
  permissions: "vb-permissoes-v1",
} as const;
const DONE = "vr-importado-v1";

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

type Ad = { id: string; clicks?: number };
type StageEntry = { stage: string; at: number; by?: string };

export function ImportLocalData() {
  const [found, setFound] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    if (localStorage.getItem(DONE)) return;
    const names: Record<string, string> = { jobs: "vagas", applications: "candidaturas", ads: "anúncios", adsense: "AdSense", clicks: "cliques", permissions: "permissões" };
    setFound(Object.entries(KEYS).filter(([k, key]) => k in names && localStorage.getItem(key)).map(([k]) => names[k]));
  }, []);

  if (!found.length) return null;

  async function run() {
    setStatus("sending");
    const out: string[] = [];
    const step = async (label: string, section: string, data: unknown) => {
      try {
        const r = await sendJson<{ imported: number }>("/api/import", "POST", { section, data });
        out.push(`${label}: ${r.imported}`);
      } catch (e) {
        out.push(`${label}: erro (${(e as Error).message})`);
      }
      setLog([...out]);
    };

    const jobs = read<{ id: string }[]>(KEYS.jobs);
    const pipeline = read<Record<string, StageEntry>>(KEYS.pipeline) ?? {};
    if (jobs) {
      const withStage = jobs.map((j) => (pipeline[j.id] ? { ...j, stage: pipeline[j.id].stage, stageAt: pipeline[j.id].at, stageBy: pipeline[j.id].by } : j));
      for (let i = 0; i < withStage.length; i += 100) await step(`Vagas ${i + 1}-${Math.min(i + 100, withStage.length)}`, "jobs", withStage.slice(i, i + 100));
    }
    const ads = read<Ad[]>(KEYS.ads) ?? [];
    for (const ad of ads) await step(`Anúncio ${ad.id}`, "ad", ad);
    const apps = read<unknown[]>(KEYS.applications);
    if (apps) await step("Candidaturas", "applications", apps);
    const clicks = read<Record<string, { card: number; saida: number }>>(KEYS.clicks) ?? {};
    const adClicks = Object.fromEntries(ads.map((a) => [a.id, a.clicks ?? 0]));
    if (Object.keys(clicks).length || ads.length) await step("Cliques", "clicks", { job: clicks, ad: adClicks });
    const adsense = read(KEYS.adsense);
    if (adsense) await step("AdSense", "adsense", adsense);
    const permissions = read(KEYS.permissions);
    if (permissions) await step("Permissões", "permissions", permissions);

    if (!out.some((l) => l.includes("erro"))) localStorage.setItem(DONE, String(Date.now()));
    setStatus("done");
  }

  return (
    <section className={`${card} mt-6 border border-accent-300`}>
      <h2 className="font-display text-xl text-ink-900">Dados antigos neste navegador</h2>
      <p className="mt-1 text-sm text-ink-700">
        Este navegador ainda guarda {found.join(", ")} da época em que o site não tinha banco. Envie para o banco para não perder nada.
        Pode apertar mais de uma vez: nada é duplicado.
      </p>
      {log.length > 0 && (
        <ul className="mt-3 list-disc pl-5 text-sm text-ink-700">{log.map((l) => <li key={l}>{l}</li>)}</ul>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {status !== "done" ? (
          <button type="button" disabled={status === "sending"} onClick={run} className={primary}>
            {status === "sending" ? "Enviando…" : "Enviar dados deste navegador para o banco"}
          </button>
        ) : (
          <button type="button" onClick={() => window.location.reload()} className={ghost}>Pronto, recarregar o painel</button>
        )}
      </div>
    </section>
  );
}
