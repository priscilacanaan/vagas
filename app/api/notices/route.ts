import { currentSession } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, route } from "@/lib/server/http";

const me = async () => (await currentSession("admin")) ?? (await currentSession("recrutador"));

/** Avisos de quem está logado (pelo e-mail da conta). */
export const GET = route(async () => {
  const s = await me();
  if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
  const { data, error } = await db().from("notices").select("id, text, at, read").eq("to_email", s.email).order("at", { ascending: false }).limit(50);
  if (error) throw error;
  return json({ notices: (data ?? []).map((n) => ({ id: n.id, to: s.email, text: n.text, at: new Date(n.at).getTime(), read: n.read })) });
});

/** Marca todos como lidos. */
export const POST = route(
  async () => {
    const s = await me();
    if (!s) return json({ error: "Sessão expirada. Entre de novo." }, 401);
    const { error } = await db().from("notices").update({ read: true }).eq("to_email", s.email).eq("read", false);
    if (error) throw error;
    return json({ ok: true });
  },
  { write: true },
);
