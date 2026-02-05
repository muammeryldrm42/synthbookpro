import { json } from "@/app/api/_util";
import { ENV } from "@/lib/env";
export async function GET() {
  return json({ ok: true, demo: ENV.DEMO_MODE, hasDb: !!process.env.DATABASE_URL, ts: new Date().toISOString() });
}
