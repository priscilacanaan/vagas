import { changePassword } from "@/lib/server/auth";
import { json, readJson, requireSession, route } from "@/lib/server/http";

export const POST = route(
  async (req) => {
    const body = await readJson<{ area: string; current: string; next: string }>(req);
    const s = await requireSession(body.area === "recrutador" ? "recrutador" : "admin");
    if (s instanceof Response) return s;
    const result = await changePassword(s.id, String(body.current ?? ""), String(body.next ?? ""));
    return "error" in result ? json({ error: result.error }, result.status) : json({ ok: true });
  },
  { write: true },
);
