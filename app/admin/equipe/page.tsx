"use client";

import { useState, type FormEvent } from "react";
import { AdminShell, PageTitle, card, field, ghost, primary } from "@/components/admin/AdminShell";
import type { Role } from "@/content/admin";
import { useTeam, type Session } from "@/lib/stores";

export default function TeamPage() {
  return <AdminShell active="equipe" requires="equipe">{(s) => <Board session={s} />}</AdminShell>;
}

function Board({ session }: { session: Session }) {
  const { users, save } = useTeam();
  const [error, setError] = useState("");
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const email = d.email.trim().toLowerCase();
    if (!d.name.trim() || !email.includes("@") || d.password.length < 8) return setError("Informe nome, e-mail e senha com 8 caracteres ou mais.");
    if (users.some((u) => u.email === email)) return setError("Já existe uma pessoa com este e-mail.");
    save([...users, { id: `u${Date.now()}`, name: d.name.trim(), email, password: d.password, role: d.role as Role, active: true }]);
    setError("");
    form.reset();
  }
  return (
    <>
      <PageTitle title="Equipe" text="Quem acessa o painel e com qual perfil. Demonstração: não use senhas reais." />
      <ul className="mt-6 space-y-2">
        {users.map((u) => (
          <li key={u.id} className={`${card} flex flex-wrap items-center gap-3`}>
            <div className="min-w-0 flex-1"><p className="font-medium">{u.name}</p><p className="text-sm text-ink-500">{u.email} · {u.role}{u.active ? "" : " · desativado"}</p></div>
            {u.email !== session.email && (
              <button type="button" onClick={() => save(users.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x)))} className={ghost}>{u.active ? "Desativar" : "Reativar"}</button>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={add} className={`${card} mt-6 grid gap-3 text-xs text-ink-700 sm:grid-cols-2`}>
        <h2 className="font-display text-xl text-ink-900 sm:col-span-2">Adicionar pessoa</h2>
        <label>Nome<input name="name" className={`${field} mt-1`} /></label>
        <label>E-mail<input name="email" type="email" className={`${field} mt-1`} /></label>
        <label>Senha provisória<input name="password" type="password" autoComplete="new-password" className={`${field} mt-1`} /></label>
        <label>Perfil<select name="role" defaultValue="Recrutador" className={`${field} mt-1`}><option>Superadmin</option><option>Gestor</option><option>Recrutador</option></select></label>
        {error && <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>}
        <button className={`${primary} sm:col-span-2`}>Adicionar</button>
      </form>
    </>
  );
}
