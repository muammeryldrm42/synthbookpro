import { z } from "zod";
import { ENV } from "@/lib/env";
import { ensureSchema } from "@/lib/db";

export function json(data: any, init?: ResponseInit) {
  return new Response(JSON.stringify(data), { headers: { "content-type": "application/json; charset=utf-8" }, ...init });
}

export async function withSchema() {
  if (!ENV.DEMO_MODE) await ensureSchema();
}

export function requireCronSecret(req: Request) {
  const u = new URL(req.url);
  const provided = req.headers.get("x-cron-secret") || u.searchParams.get("secret") || "";
  if (!ENV.CRON_SECRET) return { ok: false, reason: "CRON_SECRET is not set" };
  if (provided !== ENV.CRON_SECRET) return { ok: false, reason: "unauthorized" };
  return { ok: true };
}

export const SortSchema = z.enum(["top", "new"]).default("top");
