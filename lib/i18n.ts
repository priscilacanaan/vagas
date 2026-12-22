// Idiomas do site público. O português fica sem prefixo na URL (/vagas);
// inglês e espanhol ganham prefixo (/en/vagas, /es/vagas). O painel /admin fica só em português.
export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Atributo lang do <html> e hreflang. */
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en", es: "es" };
/** og:locale. */
export const ogLocale: Record<Locale, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" };
/** Formato de números e datas. */
export const intlLocale: Record<Locale, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
/** Nome do idioma no seletor, escrito no próprio idioma. */
export const localeNames: Record<Locale, string> = { pt: "Português", en: "English", es: "Español" };

/** "/vagas" -> "/vagas" (pt), "/en/vagas" (en). */
export function localePath(locale: Locale, path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Separa o idioma do caminho da URL: "/en/vagas" -> { locale: "en", path: "/vagas" }. No servidor, o português chega como "/pt/vagas" (rewrite do middleware). */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const m = pathname.match(/^\/(pt|en|es)(?=\/|$)/);
  if (!m) return { locale: defaultLocale, path: pathname || "/" };
  return { locale: m[1] as Locale, path: pathname.slice(m[0].length) || "/" };
}

/** Lê o parâmetro [lang] da rota (o layout já recusa idiomas desconhecidos). */
export const asLocale = (v: string): Locale => (isLocale(v) ? v : defaultLocale);
