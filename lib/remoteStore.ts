"use client";

// Coleção guardada no banco, lida e gravada pelo servidor. Mesmo jeito de usar do createLocalStore:
// useValue() devolve { value, ready, save }. Telas abertas na mesma aba se atualizam juntas.
import { useCallback, useEffect, useState } from "react";

export async function sendJson<T = Record<string, unknown>>(url: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "same-origin",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? "Não foi possível salvar.");
  return data as T;
}

export function createRemoteStore<T>(url: string, key: string, initial: T) {
  let value: T | null = null;
  let error = "";
  let loading: Promise<void> | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((f) => f());

  function refresh(): Promise<void> {
    loading ??= fetch(url, { cache: "no-store", credentials: "same-origin" })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "Não foi possível carregar.");
        value = data[key] as T;
        error = "";
      })
      .catch((e: Error) => {
        value ??= initial;
        error = e.message;
      })
      .finally(() => {
        loading = null;
        emit();
      });
    return loading;
  }

  /** Grava o valor inteiro (PUT) e mostra na hora; se o servidor recusar, avisa e recarrega. */
  async function save(next: T) {
    value = next;
    emit();
    try {
      const data = await sendJson<Record<string, T>>(url, "PUT", { [key]: next });
      if (data[key] !== undefined) value = data[key];
      error = "";
    } catch (e) {
      error = (e as Error).message;
      window.alert(error);
      await refresh();
    }
    emit();
  }

  const read = () => value ?? initial;

  function useValue() {
    const [, setTick] = useState(0);
    useEffect(() => {
      const f = () => setTick((t) => t + 1);
      listeners.add(f);
      if (value === null) refresh();
      return () => void listeners.delete(f);
    }, []);
    const saveCb = useCallback((next: T) => save(next), []);
    return { value: value ?? initial, ready: value !== null, error, save: saveCb };
  }

  return { read, refresh, save, useValue };
}
