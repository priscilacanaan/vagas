"use client";

import { useState, type FormEvent } from "react";
import { field, ghost, primary } from "@/components/admin/AdminShell";
import { demoUsers } from "@/content/admin";
import { site } from "@/content/data";
import { signIn } from "@/lib/stores";

/** Acesso rápido da demonstração: a primeira conta de cada perfil. Retirar antes do uso real. */
const quickAccess = (["Superadmin", "Gestor", "Recrutador"] as const).map((role) => demoUsers.find((u) => u.role === role)!);

export default function LoginPage() {
  const [error, setError] = useState("");
  function enter(email: string, password: string) {
    const result = signIn(email, password);
    if ("error" in result) setError(result.error);
    else window.location.href = "/admin";
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    enter(String(data.get("email")), String(data.get("password")));
  }
  return (
    <div className="grid min-h-screen place-items-center bg-night-900 px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[1.5rem] bg-paper-raised p-7 shadow-lift">
        <a href="/" className="text-sm text-brand-600 underline">{site.brandName}</a>
        <h1 className="font-display mt-2 text-3xl text-ink-900">Área restrita</h1>
        <label className="mt-5 block text-xs text-ink-700">E-mail<input name="email" type="email" required className={`${field} mt-1`} /></label>
        <label className="mt-3 block text-xs text-ink-700">Senha<input name="password" type="password" required className={`${field} mt-1`} /></label>
        {error && <p role="alert" className="mt-3 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <button className={`${primary} mt-5 w-full`}>Entrar no painel</button>
        <div className="mt-6 border-t border-sand-200 pt-4">
          <p className="text-xs text-ink-500">Demonstração: entre com um clique.</p>
          <div className="mt-2 grid gap-2">
            {quickAccess.map((u) => (
              <button key={u.id} type="button" onClick={() => enter(u.email, u.password)} className={ghost}>
                Entrar como {u.role === "Gestor" ? "Gestor (admin)" : u.role}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
