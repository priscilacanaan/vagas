"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Briefcase, CircleUserRound, Globe, Heart } from "lucide-react";
import { useLocale } from "@/components/site/LocaleProvider";
import { blogKeyFromSlug, blogSlugs } from "@/content/blogSlugs";
import { site } from "@/content/data";
import { localeNames, localePath, locales, splitLocale, type Locale } from "@/lib/i18n";
import { useFavorites } from "@/lib/stores";

export function Header() {
  const { favorites } = useFavorites();
  const { t, href } = useLocale();
  return (
    <header className="header-scroll sticky top-0 z-40 border-b border-sand-200 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 sm:flex-nowrap sm:gap-3 sm:px-4 sm:py-3">
        <a href={href("/")} className="font-display flex items-center gap-1 whitespace-nowrap text-[15px] text-ink-900 sm:gap-2 sm:text-lg">
          <Briefcase className="size-5 text-brand-500" aria-hidden /> {site.brandName}
        </a>
        {/* No celular os links descem para uma segunda linha; no computador ficam ao lado dos ícones. */}
        <nav className="order-last -mx-1.5 flex w-full items-center gap-1 overflow-x-auto whitespace-nowrap text-sm sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-2">
          <a href={href("/vagas")} className="rounded-full px-2.5 py-1.5 font-medium text-ink-900 transition-colors hover:bg-sand-100 sm:px-3 sm:py-2">{t.nav.myJob}</a>
          <a href={href("/anuncie")} className="rounded-full px-2.5 py-1.5 font-medium text-ink-900 transition-colors hover:bg-sand-100 sm:px-3 sm:py-2">{t.nav.companyAdvertise}</a>
          <a href={href("/blog")} className="rounded-full px-2.5 py-1.5 text-ink-700 hover:bg-sand-100 sm:px-3 sm:py-2">{t.nav.blog}</a>
        </nav>
        <div className="ml-auto flex items-center gap-1 text-sm sm:ml-0 sm:gap-2">
          <a href={href("/favoritas")} aria-label={t.nav.saved(favorites.length)} className="inline-flex items-center gap-1 rounded-full px-2 py-2 text-ink-700 hover:bg-sand-100 sm:px-3">
            <Heart className="size-4" /> {favorites.length > 0 && favorites.length}
          </a>
          <LanguageSwitcher />
          <a href="/admin/login" aria-label={t.nav.restricted} className="inline-flex items-center gap-1.5 rounded-full border border-sand-200 bg-paper-raised px-2.5 py-2 font-medium text-ink-900 hover:border-ink-500 sm:px-4">
            <CircleUserRound className="size-4" /> <span className="hidden lg:inline">{t.nav.restricted}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/** Mesma página em outro idioma. Artigos do blog têm endereço traduzido. */
function switchPath(pathname: string, to: Locale) {
  const { path } = splitLocale(pathname);
  const post = path.match(/^\/blog\/([^/]+)$/);
  if (post) {
    const key = blogKeyFromSlug(post[1]);
    if (key) return localePath(to, `/blog/${blogSlugs[key][to]}`);
  }
  return localePath(to, path);
}

function LanguageSwitcher() {
  const pathname = usePathname() ?? "/";
  const { locale, t } = useLocale();
  const [search, setSearch] = useState("");
  // Mantém a busca (?id=, ?area=) ao trocar de idioma.
  useEffect(() => setSearch(window.location.search), [pathname]);
  return (
    <div className="relative">
      <label htmlFor="idioma" className="sr-only">{t.nav.language}</label>
      <Globe className="pointer-events-none absolute left-2.5 top-1/2 hidden size-4 -translate-y-1/2 text-ink-500 sm:block" aria-hidden />
      <select
        id="idioma"
        value={locale}
        onChange={(e) => { window.location.href = switchPath(pathname, e.target.value as Locale) + search; }}
        className="h-9 appearance-none rounded-full border border-sand-200 bg-paper-raised px-2 text-sm sm:pl-8 sm:pr-3 text-ink-900 hover:border-ink-500"
      >
        {locales.map((l) => <option key={l} value={l} lang={l} title={localeNames[l]}>{l.toUpperCase()}</option>)}
      </select>
      {/* Links para buscadores e para quem navega sem JavaScript. */}
      <noscript>
        {locales.filter((l) => l !== locale).map((l) => <a key={l} href={switchPath(pathname, l)} hrefLang={l} className="ml-2 underline">{l.toUpperCase()}</a>)}
      </noscript>
    </div>
  );
}

export function Footer() {
  const { t, href } = useLocale();
  return (
    <footer className="mt-20 bg-night-900 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm">
        <p><span className="font-semibold text-white">{site.brandName}</span> <span className="ml-2">{t.footer.tagline}</span></p>
        <p className="flex flex-wrap gap-4">
          <a href={href("/vagas")} className="hover:text-white">{t.nav.myJob}</a>
          <a href={href("/anuncie")} className="hover:text-white">{t.nav.companyAdvertise}</a>
          <a href={href("/blog")} className="hover:text-white">{t.nav.blog}</a>
          <a href={href("/privacidade")} className="hover:text-white">{t.footer.privacy}</a>
          <button type="button" onClick={() => { localStorage.removeItem("vb-cookies"); window.location.reload(); }} className="hover:text-white">{t.footer.cookies}</button>
          <a href={href("/termos")} className="hover:text-white">{t.footer.terms}</a>
        </p>
      </div>
    </footer>
  );
}

export function CookieBanner() {
  const { t, href } = useLocale();
  const [show, setShow] = useState(false);
  useEffect(() => setShow(!localStorage.getItem("vb-cookies")), []);
  function answer(v: string) {
    localStorage.setItem("vb-cookies", v);
    window.dispatchEvent(new Event("vb-cookies-change"));
    setShow(false);
  }
  if (!show) return null;
  return (
    // Faixa no fluxo da página (acima do menu): empurra o conteúdo em vez de cobrir as vagas.
    <div role="region" aria-label={t.cookies.region} className="slide-down border-b border-sand-200 bg-paper-raised">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="text-sm text-ink-700">
        {t.cookies.text} <a href={href("/privacidade")} className="underline">{t.cookies.policy}</a>.
      </p>
      <div className="flex shrink-0 justify-end gap-2">
        <button type="button" onClick={() => answer("essenciais")} className="h-9 rounded-full px-4 text-sm text-ink-700 hover:bg-sand-100">{t.cookies.essentials}</button>
        <button type="button" onClick={() => answer("aceito")} className="btn-press shadow-button h-9 rounded-full bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-600">{t.cookies.accept}</button>
      </div>
      </div>
    </div>
  );
}
