import "server-only";
import { createSign } from "node:crypto";
import type { AnalyticsResult } from "@/lib/traffic";

// Google Analytics 4 (Data API), lido com uma conta de serviço que tem acesso de Leitor na propriedade.
// Variáveis na Vercel: GA_PROPERTY_ID (só números), GA_CLIENT_EMAIL e GA_PRIVATE_KEY (do arquivo JSON da conta de serviço).
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const CACHE_MS = 5 * 60 * 1000;

let token: { value: string; expiresAt: number } | null = null;
const cache = new Map<number, { at: number; result: AnalyticsResult }>();

function config() {
  const property = process.env.GA_PROPERTY_ID?.replace(/^properties\//, "").trim();
  const email = process.env.GA_CLIENT_EMAIL?.trim();
  // A Vercel pode guardar a chave com "\n" escrito em vez de quebras de linha.
  const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  return property && email && key ? { property, email, key } : null;
}

const base64url = (v: object) => Buffer.from(JSON.stringify(v)).toString("base64url");

async function accessToken(email: string, key: string): Promise<string> {
  if (token && token.expiresAt > Date.now() + 60_000) return token.value;
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${base64url({ alg: "RS256", typ: "JWT" })}.${base64url({ iss: email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 })}`;
  const assertion = `${unsigned}.${createSign("RSA-SHA256").update(unsigned).sign(key, "base64url")}`;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Google recusou a conta de serviço (${res.status}).`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return token.value;
}

type Report = {
  rows?: { dimensionValues: { value: string }[]; metricValues: { value: string }[] }[];
  totals?: { metricValues?: { value: string }[] }[];
};

/** Sessões por origem e mídia nos últimos dias. Nunca lança erro: o relatório do site continua mesmo sem o Google. */
export async function analyticsSources(days: number): Promise<AnalyticsResult> {
  const c = config();
  if (!c) return { status: "desligado" };
  const hit = cache.get(days);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.result;
  try {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(c.property)}:runReport`, {
      method: "POST",
      headers: { Authorization: `Bearer ${await accessToken(c.email, c.key)}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        dateRanges: [{ startDate: `${days - 1}daysAgo`, endDate: "today" }],
        dimensions: [{ name: "sessionSource" }, { name: "sessionMedium" }],
        metrics: [{ name: "sessions" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        metricAggregations: ["TOTAL"],
        limit: 50,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      const hint = res.status === 403 ? " Confira se a conta de serviço é Leitor da propriedade e se a Google Analytics Data API está ativada." : "";
      throw new Error(`Google Analytics respondeu ${res.status}.${hint}`);
    }
    const data = (await res.json()) as Report;
    const rows = (data.rows ?? []).map((r) => ({
      source: r.dimensionValues[0].value,
      medium: r.dimensionValues[1].value,
      sessions: Number(r.metricValues[0].value),
    }));
    const total = Number(data.totals?.[0]?.metricValues?.[0]?.value ?? rows.reduce((t, r) => t + r.sessions, 0));
    const result: AnalyticsResult = { status: "ok", rows, total };
    cache.set(days, { at: Date.now(), result });
    return result;
  } catch (e) {
    console.error("Google Analytics:", e);
    const message = (e as Error).message;
    return { status: "erro", message: /^(Google|O Google)/.test(message) ? message : "Não foi possível falar com o Google Analytics. Confira as variáveis GA_* na Vercel." };
  }
}
