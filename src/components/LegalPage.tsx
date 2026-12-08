import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Ornament } from "./ui";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header home={false} />
      <main id="main" className="mx-auto max-w-3xl px-5 pt-36 pb-24">
        <h1 className="text-center font-display text-5xl text-ivory">{title}</h1>
        <Ornament className="mt-6" />
        <div className="mt-12 space-y-5 leading-relaxed text-smoke [&_a]:text-gold [&_a]:underline [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ivory [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-gold">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
