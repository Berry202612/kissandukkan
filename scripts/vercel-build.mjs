// Vercel build: create/upgrade the database tables, add the starter content
// (create-only, never overwrites admin edits), then build the site.
import { execSync } from "node:child_process";

const env = { ...process.env };
// Neon connected in Vercel with the custom prefix "KISAAN_".
env.DATABASE_URL ||= env.KISAAN_DATABASE_URL;
env.DATABASE_URL_UNPOOLED ||= env.KISAAN_DATABASE_URL_UNPOOLED;
if (!env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Add it in Vercel → Settings → Environment Variables.");
  process.exit(1);
}
// Migrations need a direct (non-pooled) connection:
// DATABASE_URL_UNPOOLED (Neon) or POSTGRES_URL (Prisma Postgres); else DATABASE_URL.
env.DIRECT_URL ||= env.DATABASE_URL_UNPOOLED || env.POSTGRES_URL_NON_POOLING || (env.DATABASE_URL.startsWith("prisma") ? env.POSTGRES_URL : "") || env.DATABASE_URL;

const run = (cmd) => {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { stdio: "inherit", env });
};

run("npx prisma generate");
run("npx prisma migrate deploy");
run("npx prisma db seed");
run("npx next build");
