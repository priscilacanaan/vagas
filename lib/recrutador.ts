"use client";

// Sessão da área do recrutador — separada da sessão do painel (/admin).
// MODO DEMONSTRAÇÃO: as senhas ficam no navegador; na fase de backend o login vai para o servidor.
import { teamStore, type Session } from "@/lib/stores";

const KEY = "vr-recrutador-sessao";
/** Perfis que entram na área do recrutador. */
const allowed = ["Recrutador", "Gestor", "Superadmin"];

export function recruiterSignIn(email: string, password: string): { session: Session } | { error: string } {
  const u = teamStore.read().find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
  if (!u) return { error: "E-mail ou senha incorretos." };
  if (!u.active) return { error: "Este acesso está desativado." };
  if (!allowed.includes(u.role)) return { error: "Este acesso não tem permissão para a área do recrutador." };
  const session = { name: u.name, email: u.email, role: u.role, expiresAt: Date.now() + 8 * 3_600_000 };
  localStorage.setItem(KEY, JSON.stringify(session));
  return { session };
}

export function getRecruiterSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Session | null;
    return s && s.expiresAt > Date.now() ? s : null;
  } catch {
    return null;
  }
}

export const recruiterSignOut = () => localStorage.removeItem(KEY);
