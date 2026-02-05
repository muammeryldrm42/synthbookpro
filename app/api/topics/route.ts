import { json, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoTopics } from "@/lib/demo-data";
import { db } from "@/lib/db";

export async function GET() {
  await withSchema();
  if (ENV.DEMO_MODE) return json({ items: demoTopics });

  const sql = db();
  const items = await sql!`SELECT id, slug, title FROM topics ORDER BY title ASC`;
  return json({ items });
}
