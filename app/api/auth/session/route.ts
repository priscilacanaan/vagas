import { currentSession } from "@/lib/server/auth";
import { json, route } from "@/lib/server/http";

export const GET = route(async (req) => {
  const area = req.nextUrl.searchParams.get("area") === "recrutador" ? "recrutador" : "admin";
  return json({ session: await currentSession(area) });
});
