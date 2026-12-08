import { Suspense } from "react";
import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import { readContent } from "@/lib/content";
import Login from "./Login";
import Editor from "./Editor";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <main id="main" className="min-h-svh">
      <Suspense fallback={<p className="p-10 text-center text-muted">Loading…</p>}>
        <Gate />
      </Suspense>
    </main>
  );
}

// Reads the session cookie, so it renders per request behind the boundary.
async function Gate() {
  if (!(await isAdmin())) return <Login />;
  return <Editor initial={await readContent()} />;
}
