"use client";

// Metas mensais, ranking e relatório mensal — modo demonstração.
import { createLocalStore } from "@/lib/localStore";
import { sourceLabel, type Application } from "@/lib/crm";

export type Meta = { candidatos: number; contratados: number };
export type Metas = Record<string, Record<string, Meta>>;

/** Meta padrão da equipe: vale para quem não tem meta particular no mês. */
export const defaultMetaStore = createLocalStore<Meta>("vb-meta-padrao-v1", { candidatos: 8, contratados: 1 });
export const metasStore = createLocalStore<Metas>("vb-metas-v1", {});

export function monthOf(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(m: string): string {
  const [y, n] = m.split("-").map(Number);
  return new Date(y, n - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

export const previousMonth = (m: string) => {
  const [y, n] = m.split("-").map(Number);
  return monthOf(new Date(y, n - 2, 1).getTime());
};

/** Data da contratação: a mudança para "Contratado" no histórico (ou a entrada). */
export function hiredAt(a: Application): number {
  return [...a.history].reverse().find((h) => h.stage === "contratado")?.at ?? a.createdAt;
}

export const hiredIn = (list: Application[], m: string) => list.filter((a) => a.status === "contratado" && monthOf(hiredAt(a)) === m);
export const receivedIn = (list: Application[], m: string) => list.filter((a) => monthOf(a.createdAt) === m);

export type Row = { email: string; name: string; received: number; hired: number; meta: Meta; reached: number };

export function ranking(list: Application[], month: string, people: { email: string; name: string }[], metas: Metas, fallback: Meta): Row[] {
  return people
    .map((p) => {
      const received = receivedIn(list, month).filter((a) => a.recruiterEmail === p.email).length;
      const hired = hiredIn(list, month).filter((a) => a.recruiterEmail === p.email).length;
      const meta = metas[month]?.[p.email] ?? fallback;
      return { email: p.email, name: p.name, received, hired, meta, reached: meta.contratados ? Math.round((hired / meta.contratados) * 100) : 0 };
    })
    .sort((a, b) => b.reached - a.reached || b.hired - a.hired || b.received - a.received);
}

export function summary(list: Application[], month: string) {
  const received = receivedIn(list, month).length;
  const hired = hiredIn(list, month).length;
  return { received, hired, conversion: received ? Math.round((hired / received) * 100) : 0 };
}

export function bySource(list: Application[], month: string) {
  return Object.entries(sourceLabel)
    .map(([key, name]) => {
      const received = receivedIn(list, month).filter((a) => a.source === key).length;
      const hired = hiredIn(list, month).filter((a) => a.source === key).length;
      return { name, received, hired, rate: received ? Math.round((hired / received) * 100) : 0 };
    })
    .filter((x) => x.received || x.hired);
}
