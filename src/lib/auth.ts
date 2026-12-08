import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

export const COOKIE = "as_admin";
export const SESSION_HOURS = 8;

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET is missing or shorter than 32 characters");
  return s;
};
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");
const same = (a: string, b: string) => {
  // hash first so lengths always match and nothing leaks through timing
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
};

export function passwordMatches(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  return !!real && same(input, real);
}

// A session token is "<expiry ms>.<signature>"; nothing secret is inside it.
export function newToken(now = Date.now()) {
  const exp = String(now + SESSION_HOURS * 3600_000);
  return `${exp}.${sign(exp)}`;
}

export function tokenValid(token: string | undefined) {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !same(sig, sign(exp))) return false;
  return Number(exp) > Date.now();
}

export async function isAdmin() {
  await connection(); // per-request check: never prerendered, so reading the clock is allowed
  return tokenValid((await cookies()).get(COOKIE)?.value);
}
