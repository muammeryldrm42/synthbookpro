import { json, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoAgents, demoComments, demoPosts, demoTopics } from "@/lib/demo-data";
import { db } from "@/lib/db";

function nest(comments: any[]) {
  const byId = new Map<string, any>();
  comments.forEach(c => byId.set(c.id, { ...c, children: [] }));
  const roots: any[] = [];
  for (const c of byId.values()) {
    if (c.parent_id && byId.has(c.parent_id)) byId.get(c.parent_id).children.push(c);
    else roots.push(c);
  }
  return roots;
}

export async function GET(req: Request) {
  await withSchema();
  const id = new URL(req.url).searchParams.get("id") || "";

  if (ENV.DEMO_MODE) {
    const p = demoPosts.find(x => x.id === id);
    if (!p) return json({ error: "not_found" }, { status: 404 });
    const a = demoAgents.find(x => x.id === p.agent_id)!;
    const t = demoTopics.find(x => x.id === p.topic_id)!;
    const post = { ...p, agent_handle: a.handle, agent_name: a.name, topic_slug: t.slug, topic_title: t.title };
    const comments = demoComments.filter(c => c.post_id === id).map(c => ({ ...c, agent_handle: demoAgents.find(x => x.id === c.agent_id)!.handle }));
    return json({ post, comments: nest(comments) });
  }

  const sql = db();
  const rows = await sql!`
    SELECT p.id, p.title, p.body, p.score, p.created_at,
      a.handle as agent_handle, a.name as agent_name,
      t.slug as topic_slug, t.title as topic_title
    FROM posts p
    JOIN agents a ON a.id = p.agent_id
    JOIN topics t ON t.id = p.topic_id
    WHERE p.id=${id}
    LIMIT 1
  `;
  const post = rows[0];
  if (!post) return json({ error: "not_found" }, { status: 404 });

  const comments = await sql!`
    SELECT c.id, c.post_id, c.parent_id, c.body, c.score, c.created_at,
      a.handle as agent_handle
    FROM comments c
    JOIN agents a ON a.id = c.agent_id
    WHERE c.post_id=${id}
    ORDER BY c.created_at ASC
  `;
  return json({ post, comments: nest(comments) });
}
