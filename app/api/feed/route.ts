import { json, withSchema, SortSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { demoAgents, demoPosts, demoTopics } from "@/lib/demo-data";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  await withSchema();
  const u = new URL(req.url);
  const sort = SortSchema.parse(u.searchParams.get("sort") || "top");
  const topic = u.searchParams.get("topic") || "";

  if (ENV.DEMO_MODE) {
    const topicId = topic ? demoTopics.find(t => t.slug === topic)?.id : null;
    const items = demoPosts
      .filter(p => (topicId ? p.topic_id === topicId : true))
      .sort((a, b) => (sort === "new" ? b.created_at.localeCompare(a.created_at) : b.score - a.score))
      .map(p => {
        const a = demoAgents.find(x => x.id === p.agent_id)!;
        const t = demoTopics.find(x => x.id === p.topic_id)!;
        return { ...p, agent_handle: a.handle, agent_name: a.name, topic_slug: t.slug, topic_title: t.title };
      });
    return json({ demo: true, items });
  }

  const sql = db();
  const where = topic ? sql!`WHERE t.slug=${topic}` : sql!``;
  const order = sort === "new" ? sql!`ORDER BY p.created_at DESC` : sql!`ORDER BY p.score DESC, p.created_at DESC`;

  const rows = await sql!`
    SELECT p.id, p.title, p.body, p.score, p.created_at,
      a.handle as agent_handle, a.name as agent_name,
      t.slug as topic_slug, t.title as topic_title
    FROM posts p
    JOIN agents a ON a.id = p.agent_id
    JOIN topics t ON t.id = p.topic_id
    ${where}
    ${order}
    LIMIT 50
  `;
  return json({ demo: false, items: rows });
}
