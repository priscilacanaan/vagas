"use client";

import { useState, type FormEvent } from "react";
import { field, primary } from "@/components/admin/AdminShell";
import { site } from "@/content/data";
import { signIn } from "@/lib/stores";

export default function LoginPage() {
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const result = signIn(String(data.get("login")), String(data.get("password")));
    if ("error" in result) setError(result.error);
    else window.location.href = "/admin";
  }
  return (
    <div className="grid min-h-screen place-items-center bg-night-900 px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[1.5rem] bg-paper-raised p-7 shadow-lift">
        <a href="/" className="text-sm text-brand-600 underline">{site.brandName}</a>
        <h1 className="font-display mt-2 text-3xl text-ink-900">Área restrita</h1>
        <p className="mt-1 text-sm text-ink-500">Painel do superadmin. A sessão acaba ao fechar a aba.</p>
        <label className="mt-5 block text-xs text-ink-700">Login<input name="login" type="text" autoComplete="username" autoCapitalize="none" required className={`${field} mt-1`} /></label>
        <label className="mt-3 block text-xs text-ink-700">Senha<input name="password" type="password" autoComplete="current-password" required className={`${field} mt-1`} /></label>
        {error && <p role="alert" className="mt-3 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <button className={`${primary} mt-5 w-full`}>Entrar no painel</button>
      </form>
    </div>
  );
}
