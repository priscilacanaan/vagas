"use client";

import { useEffect, useState } from "react";
import { card } from "@/components/admin/AdminShell";
import { Table } from "@/components/admin/Reports";
import { percent } from "@/lib/relatorios";
import { TRAFFIC_PERIODS, channelLabel, type AnalyticsResult, type SourceRow, type TrafficReport } from "@/lib/traffic";

const SHOWN = 10;

/** De onde vêm as visitas: contagem do próprio site e Google Analytics, lado a lado. */
export function TrafficSources() {
  const [days, setDays] = useState(30);
  const [report, setReport] = useState<TrafficReport | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    setReport(null);
    setError("");
    fetch(`/api/traffic?days=${days}`, { cache: "no-store", credentials: "same-origin" })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error);
        if (current) setReport(data as TrafficReport);
      })
      .catch((e: Error) => current && setError(e.message || "Não foi possível carregar a origem do tráfego."));
    return () => {
      current = false;
    };
  }, [days]);

  return (
    <section className={`${card} mt-4`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl">De onde vem o tráfego</h2>
          <p className="text-xs text-ink-500">Origem das visitas ao site. Os dois números não batem exatamente: o Google só conta quem aceita os cookies.</p>
        </div>
        <select aria-label="Período" value={days} onChange={(e) => setDays(Number(e.target.value))} className="h-10 rounded-full border border-sand-200 bg-paper-raised px-3 text-sm">
          {TRAFFIC_PERIODS.map((d) => <option key={d} value={d}>Últimos {d} dias</option>)}
        </select>
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-sm text-danger">{error}</p>
      ) : !report ? (
        <p className="mt-3 text-sm text-ink-500">Carregando…</p>
      ) : (
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <SiteSources rows={report.site} />
          <Analytics result={report.analytics} />
        </div>
      )}
    </section>
  );
}

function SiteSources({ rows }: { rows: SourceRow[] }) {
  const total = rows.reduce((t, r) => t + r.visits, 0);
  return (
    <div>
      <h3 className="font-semibold text-ink-900">Contagem do site</h3>
      <p className="text-xs text-ink-500">{total} {total === 1 ? "visita" : "visitas"} no período, sem contar os aparelhos e a rede da equipe.</p>
      <Table
        head={["Origem", "Tipo", "Visitas", "%"]}
        rows={rows.slice(0, SHOWN).map((r) => [r.source, channelLabel[r.channel], r.visits, percent(r.visits, total)])}
        empty="Nenhuma visita registrada no período."
      />
      <More count={rows.length - SHOWN} />
    </div>
  );
}

function Analytics({ result }: { result: AnalyticsResult }) {
  return (
    <div>
      <h3 className="font-semibold text-ink-900">Google Analytics</h3>
      {result.status === "ok" && (
        <>
          <p className="text-xs text-ink-500">{result.total} {result.total === 1 ? "sessão" : "sessões"} no período.</p>
          <Table
            head={["Origem", "Mídia", "Sessões", "%"]}
            rows={result.rows.slice(0, SHOWN).map((r) => [r.source === "(direct)" ? "Direto" : r.source, r.medium === "(none)" ? "–" : r.medium, r.sessions, percent(r.sessions, result.total)])}
            empty="O Google Analytics não tem sessões no período."
          />
          <More count={result.rows.length - SHOWN} />
        </>
      )}
      {result.status === "desligado" && (
        <p className="mt-3 text-sm text-ink-700">
          Ainda não conectado. Para os números aparecerem aqui, cadastre <code>GA_PROPERTY_ID</code>, <code>GA_CLIENT_EMAIL</code> e <code>GA_PRIVATE_KEY</code> na Vercel e publique o site de novo.
        </p>
      )}
      {result.status === "erro" && <p role="alert" className="mt-3 text-sm text-danger">{result.message}</p>}
    </div>
  );
}

function More({ count }: { count: number }) {
  return count > 0 ? <p className="mt-2 text-xs text-ink-500">E mais {count} {count === 1 ? "origem" : "origens"}.</p> : null;
}
