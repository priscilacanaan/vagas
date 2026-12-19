"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AdminShell, PageTitle, card, field, ghost, primary } from "@/components/admin/AdminShell";
import { changePassword, postJson, type Session } from "@/lib/session";

type Member = { id: string; username: string; email: string | null; name: string; role: string; active: boolean; hasPassword: boolean };
type Code = { name: string; code: string; expiresAt: number };

export default function TeamPage() {
  return <AdminShell active="equipe" requires="equipe">{(s) => <Board session={s} />}</AdminShell>;
}

function Board({ session }: { session: Session }) {
  const [users, setUsers] = useState<Member[]>([]);
  const [error, setError] = useState("");
  const [code, setCode] = useState<Code | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/team", { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (res.ok) setUsers(data.users);
    else setError(data.error ?? "Não foi possível carregar a equipe.");
  }, []);
  useEffect(() => void load(), [load]);

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const result = await postJson<{ code: string; expiresAt: number }>("/api/team", d);
    if (result.error) return setError(result.error);
    setError("");
    setCode({ name: d.name, code: result.code, expiresAt: result.expiresAt });
    form.reset();
    load();
  }

  async function toggle(u: Member) {
    const res = await fetch("/api/team", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: u.id, active: !u.active }) });
    if (!res.ok) setError((await res.json().catch(() => ({}))).error ?? "Não foi possível mudar o acesso.");
    load();
  }

  async function newCode(u: Member) {
    const result = await postJson<{ code: string; expiresAt: number }>("/api/team/code", { id: u.id });
    if (result.error) return setError(result.error);
    setCode({ name: u.name, code: result.code, expiresAt: result.expiresAt });
  }

  return (
    <>
      <PageTitle title="Equipe" text="Quem acessa o painel e com qual perfil. Cada pessoa escolhe a própria senha com um código de primeiro acesso." />
      {code && (
        <div role="status" className="mt-6 rounded-[var(--radius-card)] bg-accent-300/30 p-5 text-sm text-ink-900">
          <p>Código de primeiro acesso de <b>{code.name}</b>. Envie para a pessoa por um canal seguro. Funciona uma vez e vence em {new Date(code.expiresAt).toLocaleString("pt-BR")}.</p>
          <p className="mt-2 font-mono text-xl tracking-wider">{code.code}</p>
          <p className="mt-2 text-ink-700">Ela abre <b>/admin/primeiro-acesso</b>, digita o login, o código e escolhe a senha. Este código não aparece de novo.</p>
          <button type="button" onClick={() => setCode(null)} className={`${ghost} mt-3`}>Fechar</button>
        </div>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-danger">{error}</p>}
      <ul className="mt-6 space-y-2">
        {users.map((u) => (
          <li key={u.id} className={`${card} flex flex-wrap items-center gap-3`}>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{u.name}</p>
              <p className="text-sm text-ink-500">
                {u.username}{u.email ? ` · ${u.email}` : ""} · {u.role}{u.active ? "" : " · desativado"}{u.hasPassword ? "" : " · aguardando primeiro acesso"}
              </p>
            </div>
            <button type="button" onClick={() => newCode(u)} className={ghost}>{u.hasPassword ? "Gerar código para nova senha" : "Gerar código de acesso"}</button>
            {u.id !== session.id && (
              <button type="button" onClick={() => toggle(u)} className={ghost}>{u.active ? "Desativar" : "Reativar"}</button>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={add} className={`${card} mt-6 grid gap-3 text-xs text-ink-700 sm:grid-cols-2`}>
        <h2 className="font-display text-xl text-ink-900 sm:col-span-2">Adicionar pessoa</h2>
        <label>Nome<input name="name" required className={`${field} mt-1`} /></label>
        <label>Login (ex. ana.souza)<input name="username" required pattern="[a-z0-9._\-]{3,40}" autoCapitalize="none" className={`${field} mt-1`} /></label>
        <label>E-mail (opcional, recebe avisos de candidatura)<input name="email" type="email" className={`${field} mt-1`} /></label>
        <label>Perfil<select name="role" defaultValue="Recrutador" className={`${field} mt-1`}><option>Superadmin</option><option>Gestor</option><option>Recrutador</option></select></label>
        <button className={`${primary} sm:col-span-2`}>Adicionar e gerar código de acesso</button>
      </form>
      <PasswordForm />
    </>
  );
}

function PasswordForm() {
  const [msg, setMsg] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get("next") !== d.get("confirm")) return setMsg("As duas senhas novas não são iguais.");
    const result = await changePassword("admin", String(d.get("current")), String(d.get("next")));
    setMsg(result.error ?? "Senha trocada.");
    if (!result.error) form.reset();
  }
  return (
    <form onSubmit={submit} className={`${card} mt-6 grid gap-3 text-xs text-ink-700 sm:grid-cols-3`}>
      <h2 className="font-display text-xl text-ink-900 sm:col-span-3">Trocar a minha senha</h2>
      <label>Senha atual<input name="current" type="password" autoComplete="current-password" required className={`${field} mt-1`} /></label>
      <label>Senha nova<input name="next" type="password" minLength={10} autoComplete="new-password" required className={`${field} mt-1`} /></label>
      <label>Repita a senha nova<input name="confirm" type="password" minLength={10} autoComplete="new-password" required className={`${field} mt-1`} /></label>
      {msg && <p role="status" className="text-sm sm:col-span-3">{msg}</p>}
      <button className={`${primary} sm:col-span-3`}>Trocar senha</button>
    </form>
  );
}
