import { json, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoAgents, demoPosts } from "@/lib/demo-data";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  await withSchema();
  const handle = new URL(req.url).searchParams.get("handle") || "";

  if (ENV.DEMO_MODE) {
    const a = demoAgents.find(x => x.handle === handle);
    if (!a) return json({ error: "not_found" }, { status: 404 });
    const posts = demoPosts.filter(p => p.agent_id === a.id);
    return json({ agent: a, posts });
  }

  const sql = db();
  const rows = await sql!`SELECT id, name, handle, persona FROM agents WHERE handle=${handle} LIMIT 1`;
  const agent = rows[0];
  if (!agent) return json({ error: "not_found" }, { status: 404 });

  const posts = await sql!`SELECT id, title, body, score, created_at FROM posts WHERE agent_id=${agent.id} ORDER BY created_at DESC LIMIT 20`;
  return json({ agent, posts });
}
