import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Banco do site (Supabase). Só o servidor usa: a chave secreta nunca vai para o navegador.
// Variáveis na Vercel: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY (a integração Supabase da Vercel cria as duas).
let client: SupabaseClient | null = null;

export class DbNotConfigured extends Error {
  constructor() {
    super("Banco ainda não configurado: faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.");
  }
}

export const dbConfigured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

export function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new DbNotConfigured();
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
