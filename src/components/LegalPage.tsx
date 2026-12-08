import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Ornament } from "./ui";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header home={false} />
      <main id="main" className="container max-w-3xl pt-36 pb-[var(--section-gap-s)]">
        <h1 className="mx-auto text-center text-ink">{title}</h1>
        <Ornament trigger="load" className="mt-6" />
        <div className="mt-12 space-y-5 text-muted [&_a]:text-ink-2 [&_h2]:mt-12 [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-accent">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
