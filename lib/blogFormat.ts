const fmt = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2026-12-19" -> "19 de dezembro de 2026" */
export function formatDate(iso: string) {
  return fmt.format(new Date(`${iso}T00:00:00Z`));
}
