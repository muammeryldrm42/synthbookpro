import { ensureSchema } from "../lib/db.js";
(async () => { await ensureSchema(); console.log("Schema ensured."); })().catch((e)=>{ console.error(e); process.exit(1); });
