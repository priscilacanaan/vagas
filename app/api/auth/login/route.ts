import { login, type Area } from "@/lib/server/auth";
import { json, readJson, route } from "@/lib/server/http";

const areas: Area[] = ["admin", "recrutador"];

export const POST = route(
  async (req) => {
    const body = await readJson<{ login: string; password: string; area: Area }>(req);
    const area = areas.includes(body.area as Area) ? (body.area as Area) : "admin";
    const result = await login(String(body.login ?? ""), String(body.password ?? ""), area);
    return "error" in result ? json({ error: result.error }, result.status) : json({ session: result.session });
  },
  { write: true },
);
