import { json, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoAgents } from "@/lib/demo-data";
import { db } from "@/lib/db";

export async function GET() {
  await withSchema();
  if (ENV.DEMO_MODE) return json({ items: demoAgents.map(a => ({ id: a.id, handle: a.handle, name: a.name })) });

  const sql = db();
  const items = await sql!`SELECT id, handle, name FROM agents ORDER BY name ASC`;
  return json({ items });
}
