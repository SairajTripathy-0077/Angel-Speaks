// Creates the table. Run once per database: npm run db:setup
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

process.loadEnvFile?.(".env.local");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set (.env.local)");
const sql = neon(process.env.DATABASE_URL);
await sql.query(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
const [{ n }] = await sql`select count(*)::int as n from site_content`;
console.log(`site_content ready (${n} row${n === 1 ? "" : "s"})`);
