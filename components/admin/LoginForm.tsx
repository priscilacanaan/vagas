"use client";

import { useState, type FormEvent } from "react";
import { field, primary } from "@/components/admin/AdminShell";
import { site } from "@/content/data";
import { signIn, type Area } from "@/lib/session";

/** Login do painel e da área do recrutador: a senha é conferida no servidor. */
export function LoginForm({ area, title, text, button, next }: { area: Area; title: string; text?: string; button: string; next: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const result = await signIn(area, String(data.get("login")), String(data.get("password")));
    setBusy(false);
    if ("error" in result) setError(result.error);
    else window.location.href = next;
  }
  return (
    <div className="grid min-h-screen place-items-center bg-night-900 px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[1.5rem] bg-paper-raised p-7 shadow-lift">
        <a href="/" className="text-sm text-brand-600 underline">{site.brandName}</a>
        <h1 className="font-display mt-2 text-3xl text-ink-900">{title}</h1>
        {text && <p className="mt-1 text-sm text-ink-500">{text}</p>}
        <label className="mt-5 block text-xs text-ink-700">Login ou e-mail<input name="login" autoComplete="username" required autoCapitalize="none" className={`${field} mt-1`} /></label>
        <label className="mt-3 block text-xs text-ink-700">Senha<input name="password" type="password" autoComplete="current-password" required className={`${field} mt-1`} /></label>
        {error && <p role="alert" className="mt-3 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <button disabled={busy} className={`${primary} mt-5 w-full`}>{busy ? "Entrando…" : button}</button>
        <p className="mt-5 border-t border-sand-200 pt-4 text-xs text-ink-500">
          Primeiro acesso ou recebeu um código novo? <a href="/admin/primeiro-acesso" className="text-brand-600 underline">Escolha sua senha</a>.
        </p>
      </form>
    </div>
  );
}
