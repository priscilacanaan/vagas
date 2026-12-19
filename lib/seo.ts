import type { Metadata } from "next";
import { site } from "@/content/data";
import { defaultLocale, htmlLang, localePath, locales, ogLocale, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/siteUrl";

/** Caminho da mesma página em cada idioma. Uma string = o mesmo caminho em todos. */
export type LocalizedPaths = string | Record<Locale, string>;

const pathFor = (paths: LocalizedPaths, locale: Locale) => localePath(locale, typeof paths === "string" ? paths : paths[locale]);

/** Canonical + hreflang (pt-BR, en, es e x-default) de uma página. */
export function alternates(locale: Locale, paths: LocalizedPaths): Metadata["alternates"] {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], absoluteUrl(pathFor(paths, l))]));
  languages["x-default"] = absoluteUrl(pathFor(paths, defaultLocale));
  return { canonical: absoluteUrl(pathFor(paths, locale)), languages };
}

/** URL absoluta da página no idioma pedido. */
export const localizedUrl = (locale: Locale, paths: LocalizedPaths) => absoluteUrl(pathFor(paths, locale));

/** Metadados básicos de uma página do site, com título, descrição, hreflang e Open Graph. */
export function pageMetadata(
  locale: Locale,
  paths: LocalizedPaths,
  { title, description, fullTitle }: { title: string; description?: string; fullTitle?: boolean },
): Metadata {
  const pageTitle = fullTitle ? title : `${title} | ${site.brandName}`;
  return {
    title: pageTitle,
    description,
    alternates: alternates(locale, paths),
    openGraph: {
      type: "website",
      title: pageTitle,
      description,
      url: localizedUrl(locale, paths),
      siteName: site.brandName,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
  };
}
