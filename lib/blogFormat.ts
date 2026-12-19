import { intlLocale, type Locale } from "@/lib/i18n";

/** "2026-12-19" -> "19 de dezembro de 2026" (pt), "December 19, 2026" (en), "19 de diciembre de 2026" (es) */
export function formatDate(iso: string, locale: Locale = "pt") {
  return new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
