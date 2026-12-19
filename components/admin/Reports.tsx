import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { card } from "@/components/admin/AdminShell";

/** Aviso fixo dos relatórios: sem servidor, cliques e candidaturas são do navegador. */
export function LocalCountNote({ children }: { children?: ReactNode }) {
  return (
    <p className="mt-4 flex gap-2 rounded-[var(--radius-control)] border border-sand-200 bg-sand-100 p-3 text-xs text-ink-700">
      <Info className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
      <span>
        <strong className="text-ink-900">Contagem local deste navegador.</strong> O site ainda não tem servidor: cliques e candidaturas
        mostram só o que aconteceu neste navegador, não o total de visitantes. Para números reais, use o analytics do site de
        destino (os links levam UTM com o id da vaga) ou ligue um banco de dados. {children}
      </span>
    </p>
  );
}

export function Stat({ label, value, hint, alert }: { label: string; value: ReactNode; hint?: ReactNode; alert?: boolean }) {
  return (
    <div className={card}>
      <p className="text-xs uppercase tracking-[0.14em] text-ink-500">{label}</p>
      <p className={`font-display mt-1 text-3xl ${alert ? "text-danger" : "text-ink-900"}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
    </div>
  );
}

export function Table({ head, rows, empty }: { head: string[]; rows: ReactNode[][]; empty?: string }) {
  if (!rows.length) return <p className="mt-3 text-sm text-ink-500">{empty ?? "Nada para mostrar."}</p>;
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-sand-200 text-xs text-ink-500">
          <tr>{head.map((h) => <th key={h} className="py-2 pr-3 font-normal">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-sand-100 last:border-0">
              {r.map((c, k) => <td key={k} className="py-2 pr-3 align-top">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Barras horizontais simples (contagem por categoria). */
export function Bars({ items, total }: { items: { name: string; count: number; muted?: boolean }[]; total: number }) {
  if (!items.length) return <p className="mt-3 text-sm text-ink-500">Nenhuma vaga.</p>;
  return (
    <ul className="mt-3 space-y-2 text-sm">
      {items.map((x) => (
        <li key={x.name}>
          <div className="flex justify-between gap-3">
            <span className="text-ink-900">{x.name}</span>
            <span className="text-ink-700">{x.count} · {total ? Math.round((x.count / total) * 100) : 0}%</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-sand-100">
            <div className={`h-2 rounded-full ${x.muted ? "bg-ink-500/40" : "bg-brand-500"}`} style={{ width: `${total ? (x.count / total) * 100 : 0}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
