import { issueSetupCode } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { json, readJson, requireSession, route } from "@/lib/server/http";

/** Novo código de primeiro acesso para alguém da equipe (também serve para "esqueci a senha"). */
export const POST = route(
  async (req) => {
    const s = await requireSession("admin", ["Superadmin"]);
    if (s instanceof Response) return s;
    const body = await readJson<{ id: string }>(req);
    const { data } = await db().from("users").select("id").eq("id", String(body.id ?? "")).maybeSingle();
    if (!data) return json({ error: "Conta não encontrada." }, 404);
    return json(await issueSetupCode(data.id));
  },
  { write: true },
);
