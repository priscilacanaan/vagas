"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Archive, BarChart3, Bell, Briefcase, ChevronLeft, ChevronRight, ExternalLink, KeyRound, LogOut, Megaphone, Target, UserCheck, Users } from "lucide-react";
import { can, setCustomPermissions, type Permission } from "@/content/admin";
import { permissionsStore } from "@/lib/permissions";
import { site } from "@/content/data";
import { loadSession, signOut, type Session } from "@/lib/session";
import { useNotices } from "@/lib/stores";

type NavKey = "vagas" | "arquivo" | "candidatos" | "metas" | "relatorios" | "publicidade" | "equipe" | "permissoes";

const nav: { key: NavKey; href: string; label: string; icon: typeof Bell; needs?: Permission }[] = [
  { key: "vagas", href: "/admin", label: "Vagas", icon: Briefcase },
  { key: "arquivo", href: "/admin/arquivo", label: "Arquivo", icon: Archive, needs: "vagas.arquivo" },
  { key: "relatorios", href: "/admin/relatorios", label: "Relatórios", icon: BarChart3, needs: "relatorios" },
  { key: "publicidade", href: "/admin/publicidade", label: "Publicidade", icon: Megaphone, needs: "publicidade" },
  { key: "equipe", href: "/admin/equipe", label: "Equipe", icon: Users, needs: "equipe" },
  { key: "permissoes", href: "/admin/permissoes", label: "Permissões", icon: KeyRound, needs: "permissoes" },
];

export const field =
  "h-11 w-full rounded-[var(--radius-control)] border border-sand-200 bg-paper-raised px-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none";
export const card = "rounded-[var(--radius-card)] bg-paper-raised p-5 shadow-soft";
export const primary = "inline-flex h-10 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-40";
export const ghost = "inline-flex h-10 items-center justify-center rounded-full border border-sand-200 px-4 text-sm text-ink-900 hover:bg-sand-100";

export function AdminShell({ active, requires, children }: { active: NavKey; requires?: Permission; children: (s: Session) => ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem("vb-menu") === "recolhido");
    loadSession("admin").then(async (s) => {
      if (s) {
        await permissionsStore.refresh();
        setCustomPermissions(permissionsStore.read());
      }
      if (!s) window.location.replace("/admin/login");
      else if (requires && !can(s.role, requires)) window.location.replace("/admin");
      else setSession(s);
    });
  }, [requires]);

  if (!session) return <div className="grid min-h-screen place-items-center text-sm text-ink-500">Carregando painel…</div>;

  function toggle() {
    localStorage.setItem("vb-menu", collapsed ? "aberto" : "recolhido");
    setCollapsed(!collapsed);
  }
  const label = collapsed ? "hidden" : "hidden lg:inline";

  return (
    <div className={`min-h-screen lg:grid ${collapsed ? "lg:grid-cols-[72px_1fr]" : "lg:grid-cols-[232px_1fr]"}`}>
      <aside className="top-0 z-30 flex flex-wrap items-center justify-between gap-2 bg-night-900 px-4 py-3 text-white lg:sticky lg:h-screen lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:overflow-y-auto lg:py-6">
        <a href="/admin" className="font-display whitespace-nowrap text-lg">{collapsed ? site.brandName.charAt(0) : site.brandName}</a>
        <button type="button" onClick={toggle} aria-label={collapsed ? "Expandir menu" : "Recolher menu"} className="hidden size-9 shrink-0 place-items-center rounded-lg text-white/65 hover:bg-white/10 lg:grid">
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
        <nav aria-label="Painel" className="order-last flex w-full gap-1 overflow-x-auto lg:order-none lg:mt-4 lg:flex-col">
          {nav.filter((n) => !n.needs || can(session.role, n.needs)).map(({ key, href, label: text, icon: Icon }) => (
            <a key={key} href={href} title={text} aria-label={text} aria-current={active === key ? "page" : undefined}
              className={`inline-flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-sm ${active === key ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"}`}>
              <Icon className="size-4" /> <span className={label}>{text}</span>
            </a>
          ))}
          <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Ver site" className="inline-flex items-center gap-3 px-3 py-2.5 text-sm text-white/65 hover:text-white">
            <ExternalLink className="size-4" /> <span className={label}>Ver site</span>
          </a>
        </nav>
        <div className={`flex items-center gap-2 lg:mt-auto lg:border-t lg:border-white/10 lg:pt-4 ${collapsed ? "lg:flex-col" : ""}`}>
          <div className={collapsed ? "hidden" : "hidden min-w-0 flex-1 lg:block"}>
            <p className="truncate text-sm">{session.name}</p>
            <p className="text-xs text-white/50">{session.role}</p>
          </div>
          <NoticeBell email={session.email} />
          <button type="button" aria-label="Sair" title="Sair" onClick={async () => { await signOut("admin"); window.location.href = "/admin/login"; }} className="grid size-9 place-items-center rounded-lg text-white/65 hover:bg-white/10">
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>
      <main className="min-w-0 bg-paper px-4 py-8 sm:px-8 lg:px-10">{children(session)}</main>
    </div>
  );
}

function NoticeBell({ email }: { email: string }) {
  const { notices, unread, markAllRead } = useNotices(email);
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button type="button" aria-label={unread ? `Avisos (${unread} novos)` : "Avisos"} aria-expanded={open}
        onClick={() => { if (!open) markAllRead(); setOpen(!open); }} className="relative grid size-9 place-items-center rounded-lg text-white/65 hover:bg-white/10">
        <Bell className="size-4" />
        {unread > 0 && <span className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-danger px-1 text-[10px] font-semibold text-white">{unread}</span>}
      </button>
      {open && (
        <div className="fixed bottom-16 left-4 z-50 w-72 rounded-[var(--radius-card)] bg-paper-raised p-3 text-ink-900 shadow-lift">
          {notices.length === 0 ? <p className="text-sm text-ink-500">Nenhum aviso.</p> : (
            <ul className="max-h-72 space-y-2 overflow-y-auto">
              {notices.slice(0, 10).map((n) => (
                <li key={n.id} className="rounded-[var(--radius-control)] bg-sand-100 p-2.5 text-sm">
                  {n.text}<span className="block text-xs text-ink-500">{new Date(n.at).toLocaleString("pt-BR")}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function PageTitle({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl text-ink-900">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-500">{text}</p>
      </div>
      {children}
    </header>
  );
}

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose} className="fixed inset-0 z-[70] flex items-end justify-center bg-night-900/60 md:items-center md:p-6">
      <div onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.5rem] bg-paper-raised p-6 shadow-lift md:rounded-[1.5rem]">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-2xl text-ink-900">{title}</h2>
          <button type="button" onClick={onClose} className={ghost}>Fechar</button>
        </div>
        {children}
      </div>
    </div>
  );
}
