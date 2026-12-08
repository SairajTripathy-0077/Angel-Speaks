import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { neon } from "@neondatabase/serverless";
import { defaultContent, withDefaults, type SiteContent } from "@/content/model";

export const CONTENT_TAG = "content";

// Lazily created so pages still build where DATABASE_URL is absent (they use the defaults).
const db = () => neon(process.env.DATABASE_URL!);

// Fresh read, no cache: for the admin editor.
export async function readContent(): Promise<SiteContent> {
  if (!process.env.DATABASE_URL) return defaultContent;
  const rows = await db()`select data from site_content where id = 'site'`;
  return rows[0] ? withDefaults(rows[0].data) : defaultContent;
}

// Cached read for the public pages; a save from /admin expires it at once.
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return readContent();
}

export async function writeContent(c: SiteContent) {
  await db()`
    insert into site_content (id, data, updated_at) values ('site', ${JSON.stringify(c)}::jsonb, now())
    on conflict (id) do update set data = excluded.data, updated_at = now()`;
}
