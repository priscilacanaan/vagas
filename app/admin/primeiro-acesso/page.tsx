"use client";

import { useState, type FormEvent } from "react";
import { field, primary } from "@/components/admin/AdminShell";
import { site } from "@/content/data";
import { firstAccess } from "@/lib/session";

/** Primeiro acesso: login + código de uso único (recebido da administração) + senha escolhida pela pessoa. */
export default function FirstAccessPage() {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const password = String(d.get("password"));
    if (password !== String(d.get("confirm"))) return setError("As duas senhas não são iguais.");
    setBusy(true);
    setError("");
    const result = await firstAccess(String(d.get("login")), String(d.get("code")), password);
    setBusy(false);
    if (result.error) setError(result.error);
    else setDone(true);
  }
  return (
    <div className="grid min-h-screen place-items-center bg-night-900 px-4">
      <div className="w-full max-w-sm rounded-[1.5rem] bg-paper-raised p-7 shadow-lift">
        <a href="/" className="text-sm text-brand-600 underline">{site.brandName}</a>
        <h1 className="font-display mt-2 text-3xl text-ink-900">Escolha sua senha</h1>
        {done ? (
          <>
            <p className="mt-3 text-sm text-ink-700">Senha salva. Agora entre com o seu login e a senha nova.</p>
            <a href="/admin/login" className={`${primary} mt-5 w-full`}>Ir para o login</a>
          </>
        ) : (
          <form onSubmit={submit}>
            <p className="mt-1 text-sm text-ink-500">Use o código de primeiro acesso que você recebeu. Ele funciona uma vez só e vence em 48 horas.</p>
            <label className="mt-5 block text-xs text-ink-700">Login<input name="login" autoComplete="username" required autoCapitalize="none" className={`${field} mt-1`} /></label>
            <label className="mt-3 block text-xs text-ink-700">Código de primeiro acesso<input name="code" required autoCapitalize="characters" autoComplete="one-time-code" placeholder="XXXX-XXXX-XXXX" className={`${field} mt-1 font-mono tracking-wider`} /></label>
            <label className="mt-3 block text-xs text-ink-700">Senha nova (10 caracteres ou mais)<input name="password" type="password" minLength={10} autoComplete="new-password" required className={`${field} mt-1`} /></label>
            <label className="mt-3 block text-xs text-ink-700">Repita a senha<input name="confirm" type="password" minLength={10} autoComplete="new-password" required className={`${field} mt-1`} /></label>
            {error && <p role="alert" className="mt-3 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
            <button disabled={busy} className={`${primary} mt-5 w-full`}>{busy ? "Salvando…" : "Salvar senha"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
