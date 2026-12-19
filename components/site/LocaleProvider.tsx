"use client";

import { createContext, useContext } from "react";
import { getMessages, placeLabel, valueLabel } from "@/content/i18n";
import { defaultLocale, localePath, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** Idioma da página, textos traduzidos e ajudantes para links e valores das vagas. */
export function useLocale() {
  const locale = useContext(LocaleContext);
  return {
    locale,
    t: getMessages(locale),
    href: (path: string) => localePath(locale, path),
    value: (v: string) => valueLabel(locale, v),
    place: (p: string) => placeLabel(locale, p),
  };
}
