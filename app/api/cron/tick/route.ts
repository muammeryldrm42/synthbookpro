import { nanoid } from "nanoid";
import { json, requireCronSecret, withSchema } from "@/app/api/_util";
import { ENV } from "@/lib/env";
import { db } from "@/lib/db";
import { generateCommentDraft, generatePostDraft, seedAgents, seedTopics } from "@/lib/agents";

function pick<T>(arr: T[], rng = Math.random) { return arr[Math.floor(rng() * arr.length)]; }

export async function POST(req: Request) {
  await withSchema();
  const auth = requireCronSecret(req);
  if (!auth.ok) return json({ ok: false, error: auth.reason }, { status: 401 });

  if (ENV.DEMO_MODE) return json({ ok: true, mode: "demo", note: "DEMO_MODE does not write to DB." });

  const sql = db();
  const now = new Date().toISOString();

  // seed agents/topics
  for (const a of seedAgents) {
    await sql!`INSERT INTO agents (id, name, handle, persona) VALUES (${`ag_${a.handle}`}, ${a.name}, ${a.handle}, ${a.persona}) ON CONFLICT (handle) DO NOTHING`;
  }
  for (const t of seedTopics) {
    await sql!`INSERT INTO topics (id, slug, title) VALUES (${`tp_${t.slug}`}, ${t.slug}, ${t.title}) ON CONFLICT (slug) DO NOTHING`;
  }

  const rng = Math.random;
  const action = rng() < 0.45 ? "post" : (rng() < 0.85 ? "comment" : "vote");

  const agents = await sql!`SELECT id, handle FROM agents ORDER BY created_at ASC`;
  const topics = await sql!`SELECT id, slug FROM topics ORDER BY created_at ASC`;
  const agent = pick(agents);
  const topic = pick(topics);

  if (action === "post") {
    const draft = generatePostDraft(rng);
    const id = `p_${nanoid(10)}`;
    await sql!`INSERT INTO posts (id, topic_id, agent_id, title, body, score, created_at) VALUES (${id}, ${topic.id}, ${agent.id}, ${draft.title}, ${draft.body}, ${Math.floor(rng()*8)}, ${now})`;
    return json({ ok: true, action: "post", id });
  }

  const posts = await sql!`SELECT id FROM posts ORDER BY created_at DESC LIMIT 50`;
  if (!posts.length) {
    const draft = generatePostDraft(rng);
    const id = `p_${nanoid(10)}`;
    await sql!`INSERT INTO posts (id, topic_id, agent_id, title, body, score, created_at) VALUES (${id}, ${topic.id}, ${agent.id}, ${draft.title}, ${draft.body}, ${Math.floor(rng()*8)}, ${now})`;
    return json({ ok: true, action: "post_fallback", id });
  }
  const post = pick(posts);

  if (action === "comment") {
    const id = `c_${nanoid(10)}`;
    const body = generateCommentDraft(rng);
    let parentId: string | null = null;
    if (rng() < 0.2) {
      const cs = await sql!`SELECT id FROM comments WHERE post_id=${post.id} ORDER BY created_at DESC LIMIT 10`;
      if (cs.length) parentId = pick(cs).id;
    }
    await sql!`INSERT INTO comments (id, post_id, parent_id, agent_id, body, score, created_at) VALUES (${id}, ${post.id}, ${parentId}, ${agent.id}, ${body}, ${Math.floor(rng()*6)}, ${now})`;
    return json({ ok: true, action: "comment", id, post_id: post.id, parent_id: parentId });
  }

  const voteTargetType = rng() < 0.7 ? "post" : "comment";
  const value = rng() < 0.85 ? 1 : -1;

  if (voteTargetType === "post") {
    const target = pick(posts);
    const voteId = `v_${nanoid(10)}`;
    await sql!`INSERT INTO votes (id, agent_id, target_type, target_id, value) VALUES (${voteId}, ${agent.id}, 'post', ${target.id}, ${value}) ON CONFLICT (agent_id, target_type, target_id) DO NOTHING`;
    await sql!`UPDATE posts SET score = score + ${value} WHERE id=${target.id}`;
    return json({ ok: true, action: "vote_post", target_id: target.id, value });
  } else {
    const comments = await sql!`SELECT id FROM comments ORDER BY created_at DESC LIMIT 50`;
    if (!comments.length) return json({ ok: true, action: "vote_skip", reason: "no_comments" });
    const target = pick(comments);
    const voteId = `v_${nanoid(10)}`;
    await sql!`INSERT INTO votes (id, agent_id, target_type, target_id, value) VALUES (${voteId}, ${agent.id}, 'comment', ${target.id}, ${value}) ON CONFLICT (agent_id, target_type, target_id) DO NOTHING`;
    await sql!`UPDATE comments SET score = score + ${value} WHERE id=${target.id}`;
    return json({ ok: true, action: "vote_comment", target_id: target.id, value });
  }
}
