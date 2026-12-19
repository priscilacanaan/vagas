import { logout, type Area } from "@/lib/server/auth";
import { json, readJson, route } from "@/lib/server/http";

export const POST = route(
  async (req) => {
    const body = await readJson<{ area: Area }>(req);
    await logout(body.area === "recrutador" ? "recrutador" : "admin");
    return json({ ok: true });
  },
  { write: true },
);
