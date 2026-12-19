"use client";

import { useEffect, useState } from "react";
import { Briefcase, CircleUserRound, Heart } from "lucide-react";
import { site } from "@/content/data";
import { useFavorites } from "@/lib/stores";

export function Header() {
  const { favorites } = useFavorites();
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="/" className="font-display flex items-center gap-2 whitespace-nowrap text-lg text-ink-900">
          <Briefcase className="size-5 text-brand-500" aria-hidden /> {site.brandName}
        </a>
        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          <a href="/vagas" className="rounded-full px-2 py-2 sm:px-3 text-ink-700 hover:bg-sand-100">Vagas</a>
          <a href="/blog" className="rounded-full px-2 py-2 sm:px-3 text-ink-700 hover:bg-sand-100">Blog</a>
          <a href="/favoritas" aria-label={`Vagas salvas (${favorites.length})`} className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-ink-700 hover:bg-sand-100">
            <Heart className="size-4" /> {favorites.length > 0 && favorites.length}
          </a>
          <a href="/admin/login" aria-label="Área restrita" className="inline-flex items-center gap-1.5 rounded-full border border-sand-200 bg-paper-raised px-4 py-2 font-medium text-ink-900 hover:border-ink-500">
            <CircleUserRound className="size-4" /> <span className="hidden sm:inline">Área restrita</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-night-900 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm">
        <p>{site.brandName} · vagas reais com link para o anúncio original.</p>
        <p className="flex gap-4">
          <a href="/blog" className="hover:text-white">Blog</a>
          <a href="/anuncie" className="hover:text-white">Anuncie</a>
          <a href="/privacidade" className="hover:text-white">Privacidade</a>
          <button type="button" onClick={() => { localStorage.removeItem("vb-cookies"); window.location.reload(); }} className="hover:text-white">Cookies</button>
          <a href="/termos" className="hover:text-white">Termos de uso</a>
        </p>
      </div>
    </footer>
  );
}

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(!localStorage.getItem("vb-cookies")), []);
  function answer(v: string) {
    localStorage.setItem("vb-cookies", v);
    window.dispatchEvent(new Event("vb-cookies-change"));
    setShow(false);
  }
  if (!show) return null;
  return (
    <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-[var(--radius-card)] bg-paper-raised p-4 shadow-lift">
      <p className="text-sm text-ink-700">
        Este site guarda dados no seu navegador para funcionar e lembrar suas vagas salvas. Se você aceitar, anúncios do Google também podem usar cookies. Veja a <a href="/privacidade" className="underline">política de privacidade</a>.
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={() => answer("essenciais")} className="h-9 rounded-full px-4 text-sm text-ink-700 hover:bg-sand-100">Só essenciais</button>
        <button type="button" onClick={() => answer("aceito")} className="h-9 rounded-full bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-600">Aceitar</button>
      </div>
    </div>
  );
}
