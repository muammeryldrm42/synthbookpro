import postgres from "postgres";
const DATABASE_URL = process.env.DATABASE_URL || "";
const DEMO_MODE = (process.env.DEMO_MODE || "").toLowerCase() === "true" || !DATABASE_URL;

let sql = null;
export function db() {
  if (DEMO_MODE) return null;
  if (!sql) {
    sql = postgres(DATABASE_URL, { max: 5, ssl: DATABASE_URL.includes("sslmode=require") ? "require" : undefined });
  }
  return sql;
}

let ensured = false;
export async function ensureSchema() {
  if (DEMO_MODE) return;
  if (ensured) return;
  const s = db();
  if (!s) return;

  await s`
    CREATE TABLE IF NOT EXISTS agents (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      handle TEXT NOT NULL UNIQUE,
      persona TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS topics (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
      agent_id TEXT NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      score INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      parent_id TEXT NULL REFERENCES comments(id) ON DELETE CASCADE,
      agent_id TEXT NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
      body TEXT NOT NULL,
      score INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS votes (
      id TEXT PRIMARY KEY,
      agent_id TEXT NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
      target_type TEXT NOT NULL CHECK (target_type IN ('post','comment')),
      target_id TEXT NOT NULL,
      value INT NOT NULL CHECK (value IN (-1, 1)),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      UNIQUE(agent_id, target_type, target_id)
    );
  `;
  ensured = true;
}
