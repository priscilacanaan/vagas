// Origem do tráfego: classifica cada visita pelo UTM do link ou pelo site de onde a pessoa veio.

export type Channel = "busca" | "social" | "ia" | "pago" | "campanha" | "site" | "direto";
export const channelLabel: Record<Channel, string> = {
  busca: "Busca",
  social: "Rede social",
  ia: "Assistente de IA",
  pago: "Anúncio pago",
  campanha: "Campanha (UTM)",
  site: "Outro site",
  direto: "Direto",
};

export type Origin = { source: string; channel: Channel; campaign: string | null };
export type SourceRow = { source: string; channel: Channel; visits: number };
export type AnalyticsRow = { source: string; medium: string; sessions: number };
export type AnalyticsResult =
  | { status: "ok"; rows: AnalyticsRow[]; total: number }
  | { status: "desligado" }
  | { status: "erro"; message: string };
export type TrafficReport = { days: number; site: SourceRow[]; analytics: AnalyticsResult };

export const TRAFFIC_PERIODS = [7, 30, 90];

type Known = { name: string; channel: Channel; host: RegExp; alias: string[] };

// A ordem importa: gemini.google.com antes de google.com, por exemplo.
const known: Known[] = [
  { name: "ChatGPT", channel: "ia", host: /(^|\.)(chatgpt\.com|chat\.openai\.com)$/, alias: ["chatgpt", "openai"] },
  { name: "Gemini", channel: "ia", host: /^gemini\.google\.com$/, alias: ["gemini"] },
  { name: "Claude", channel: "ia", host: /(^|\.)claude\.ai$/, alias: ["claude"] },
  { name: "Perplexity", channel: "ia", host: /(^|\.)perplexity\.ai$/, alias: ["perplexity"] },
  { name: "Copilot", channel: "ia", host: /^copilot\.microsoft\.com$/, alias: ["copilot"] },
  { name: "Gmail", channel: "site", host: /^(mail\.google\.com|com\.google\.android\.gm)$/, alias: ["gmail"] },
  { name: "Google", channel: "busca", host: /^((www\.|news\.)?google\.[a-z.]{2,6}|com\.google\.android\.googlequicksearchbox)$/, alias: ["google"] },
  { name: "Bing", channel: "busca", host: /(^|\.)bing\.com$/, alias: ["bing"] },
  { name: "DuckDuckGo", channel: "busca", host: /(^|\.)duckduckgo\.com$/, alias: ["duckduckgo"] },
  { name: "Yahoo", channel: "busca", host: /(^|\.)search\.yahoo\.com$/, alias: ["yahoo"] },
  { name: "LinkedIn", channel: "social", host: /(^|\.)(linkedin\.com|lnkd\.in)$|^com\.linkedin\.android$/, alias: ["linkedin"] },
  { name: "Instagram", channel: "social", host: /(^|\.)instagram\.com$|^com\.instagram\.android$/, alias: ["instagram", "ig"] },
  { name: "Facebook", channel: "social", host: /(^|\.)(facebook\.com|fb\.com|fb\.me)$|^com\.facebook\.katana$/, alias: ["facebook", "fb"] },
  { name: "WhatsApp", channel: "social", host: /(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp$/, alias: ["whatsapp", "wa"] },
  { name: "Telegram", channel: "social", host: /(^|\.)(t\.me|telegram\.org)$|^org\.telegram\.messenger$/, alias: ["telegram"] },
  { name: "X (Twitter)", channel: "social", host: /(^|\.)(x\.com|twitter\.com|t\.co)$/, alias: ["twitter", "x"] },
  { name: "YouTube", channel: "social", host: /(^|\.)(youtube\.com|youtu\.be)$/, alias: ["youtube"] },
  { name: "TikTok", channel: "social", host: /(^|\.)tiktok\.com$/, alias: ["tiktok"] },
  { name: "Reddit", channel: "social", host: /(^|\.)reddit\.com$/, alias: ["reddit"] },
];

const PAID = /^(cpc|ppc|paid.*|ads?|cpm|display)$/;

const clean = (v: string | null, max: number) => (v ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);

function hostOf(referrer: string): string {
  try {
    return new URL(referrer).hostname.toLowerCase();
  } catch {
    return "";
  }
}

/** Origem da visita. UTM vale mais que o site de origem; sem nenhum dos dois, é acesso direto. */
export function originOf(search: string, referrer: string, ownHost: string): Origin {
  const q = new URLSearchParams(search);
  const campaign = clean(q.get("utm_campaign"), 100) || null;
  const utm = clean(q.get("utm_source"), 60).toLowerCase();
  const paid = PAID.test(clean(q.get("utm_medium"), 40).toLowerCase()) || q.has("gclid");
  if (utm) {
    const k = known.find((x) => x.alias.includes(utm) || x.host.test(utm));
    return { source: k?.name ?? utm, channel: paid ? "pago" : (k?.channel ?? "campanha"), campaign };
  }
  if (q.has("gclid")) return { source: "Google", channel: "pago", campaign };
  const host = hostOf(referrer);
  if (host && host !== ownHost.split(":")[0].toLowerCase()) {
    const k = known.find((x) => x.host.test(host));
    return { source: k?.name ?? host.replace(/^www\./, "").slice(0, 100), channel: k?.channel ?? "site", campaign };
  }
  if (q.has("fbclid")) return { source: "Facebook", channel: "social", campaign };
  return { source: "Direto", channel: "direto", campaign };
}
