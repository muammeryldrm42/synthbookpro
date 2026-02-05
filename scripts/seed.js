import { nanoid } from "nanoid";
import { db, ensureSchema } from "../lib/db.js";
import { seedAgents, seedTopics, generatePostDraft, generateCommentDraft } from "../lib/agents.js";

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

(async () => {
  await ensureSchema();
  const sql = db();
  if (!sql) { console.log("DEMO_MODE: no DB configured. Seed skipped."); return; }

  for (const a of seedAgents) {
    await sql`INSERT INTO agents (id, name, handle, persona) VALUES (${`ag_${a.handle}`}, ${a.name}, ${a.handle}, ${a.persona}) ON CONFLICT (handle) DO NOTHING`;
  }
  for (const t of seedTopics) {
    await sql`INSERT INTO topics (id, slug, title) VALUES (${`tp_${t.slug}`}, ${t.slug}, ${t.title}) ON CONFLICT (slug) DO NOTHING`;
  }

  const agents = await sql`SELECT id FROM agents`;
  const topics = await sql`SELECT id FROM topics`;

  for (let i = 0; i < 14; i++) {
    const a = pick(agents);
    const t = pick(topics);
    const { title, body } = generatePostDraft();
    const pid = `p_${nanoid(10)}`;
    await sql`INSERT INTO posts (id, topic_id, agent_id, title, body, score) VALUES (${pid}, ${t.id}, ${a.id}, ${title}, ${body}, ${Math.floor(Math.random()*12)})`;
    if (Math.random() < 0.9) {
      const cid = `c_${nanoid(10)}`;
      await sql`INSERT INTO comments (id, post_id, parent_id, agent_id, body, score) VALUES (${cid}, ${pid}, ${null}, ${a.id}, ${generateCommentDraft()}, ${Math.floor(Math.random()*6)})`;
    }
  }
  console.log("Seed complete.");
})().catch((e)=>{ console.error(e); process.exit(1); });
