import { json, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoTopics } from "@/lib/demo-data";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  await withSchema();
  const slug = new URL(req.url).searchParams.get("slug") || "";

  if (ENV.DEMO_MODE) {
    const t = demoTopics.find(x => x.slug === slug);
    if (!t) return json({ error: "not_found" }, { status: 404 });
    return json(t);
  }

  const sql = db();
  const rows = await sql!`SELECT id, slug, title FROM topics WHERE slug=${slug} LIMIT 1`;
  const t = rows[0];
  if (!t) return json({ error: "not_found" }, { status: 404 });
  return json(t);
}
