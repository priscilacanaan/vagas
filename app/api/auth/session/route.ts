import { currentSession, markTeamDevice } from "@/lib/server/auth";
import { json, route } from "@/lib/server/http";

export const GET = route(async (req) => {
  const area = req.nextUrl.searchParams.get("area") === "recrutador" ? "recrutador" : "admin";
  const session = await currentSession(area);
  if (session) await markTeamDevice();
  return json({ session });
});
