import { redeemSetupCode } from "@/lib/server/auth";
import { json, readJson, route } from "@/lib/server/http";

export const POST = route(
  async (req) => {
    const body = await readJson<{ login: string; code: string; password: string }>(req);
    const result = await redeemSetupCode(String(body.login ?? ""), String(body.code ?? ""), String(body.password ?? ""));
    return "error" in result ? json({ error: result.error }, result.status) : json({ ok: true });
  },
  { write: true },
);
