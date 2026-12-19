"use client";

import { useState, type FormEvent } from "react";
import { field, ghost, primary } from "@/components/admin/AdminShell";
import { demoUsers } from "@/content/admin";
import { site } from "@/content/data";
import { recruiterSignIn } from "@/lib/recrutador";

/** Acesso rápido da demonstração. Retirar antes do uso real. */
const demoRecruiter = demoUsers.find((u) => u.role === "Recrutador")!;

export default function RecruiterLoginPage() {
  const [error, setError] = useState("");
  function enter(email: string, password: string) {
    const result = recruiterSignIn(email, password);
    if ("error" in result) setError(result.error);
    else window.location.href = "/recrutador";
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
        <h1 className="font-display mt-2 text-3xl text-ink-900">Área do recrutador</h1>
        <p className="mt-1 text-sm text-ink-500">Acompanhe as vagas cadastradas à mão, da chegada até a publicação.</p>
        <label className="mt-5 block text-xs text-ink-700">E-mail<input name="email" type="email" required className={`${field} mt-1`} /></label>
        <label className="mt-3 block text-xs text-ink-700">Senha<input name="password" type="password" required className={`${field} mt-1`} /></label>
        {error && <p role="alert" className="mt-3 rounded-[var(--radius-control)] bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
        <button className={`${primary} mt-5 w-full`}>Entrar</button>
        <div className="mt-6 border-t border-sand-200 pt-4">
          <p className="text-xs text-ink-500">Demonstração: entre com um clique.</p>
          <button type="button" onClick={() => enter(demoRecruiter.email, demoRecruiter.password)} className={`${ghost} mt-2 w-full`}>
            Entrar como {demoRecruiter.name}
          </button>
        </div>
      </form>
    </div>
  );
}
