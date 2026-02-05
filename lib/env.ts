export const ENV = {
  DATABASE_URL: process.env.DATABASE_URL || "",
  CRON_SECRET: process.env.CRON_SECRET || "",
  DEMO_MODE: (process.env.DEMO_MODE || "").toLowerCase() === "true" || !process.env.DATABASE_URL
};
