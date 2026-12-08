"use server";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { COOKIE, SESSION_HOURS, isAdmin, newToken, passwordMatches } from "@/lib/auth";
import { CONTENT_TAG, writeContent } from "@/lib/content";
import { sanitize, type SiteContent } from "@/content/model";

export async function login(_prev: string | null, form: FormData): Promise<string | null> {
  if (!passwordMatches(String(form.get("password") ?? ""))) {
    // shortcut: a fixed delay only slows guessing; add a shared rate limit (e.g. Upstash) if the URL gets attacked
    await new Promise((r) => setTimeout(r, 800));
    return "That password is not right.";
  }
  (await cookies()).set(COOKIE, newToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/admin");
}

export async function saveContent(input: SiteContent): Promise<{ ok: true; content: SiteContent } | { ok: false; error: string }> {
  if (!(await isAdmin())) return { ok: false, error: "Your session has ended. Log in again." };
  const clean = sanitize(input, process.env.CLOUDINARY_CLOUD_NAME ?? "");
  try {
    await writeContent(clean);
  } catch (e) {
    console.error("saveContent", e);
    return { ok: false, error: "Could not reach the database. Nothing was saved; try again." };
  }
  updateTag(CONTENT_TAG); // the public site shows the change on the next visit
  return { ok: true, content: clean };
}

// Signs one direct browser-to-Cloudinary upload; the API secret never leaves the server.
export async function signUpload() {
  if (!(await isAdmin())) return null;
  const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloudName || !apiKey || !secret) return null;
  const folder = "angel-speaks";
  const timestamp = Math.round(Date.now() / 1000);
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  return { cloudName, apiKey, folder, timestamp, signature };
}
