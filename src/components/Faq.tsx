"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/content/model";
import { SectionHeading } from "./ui";

export default function Faq({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="curved relative isolate overflow-hidden bg-paper-2 py-[calc(var(--section-gap-s)+2rem)]">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="container max-w-4xl">
        <SectionHeading id="faq-title" title="Questions" />
        <Accordion.Root type="single" collapsible className="reveal space-y-3">
          {faqs.map((f, i) => (
            <Accordion.Item key={f.q} value={`q${i}`} className="rounded-[var(--radius-card)] border border-rule bg-paper px-6 transition-colors hover:border-accent/50 data-[state=open]:border-accent/60">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-title text-ink transition-colors hover:text-ink-2">
                  {f.q}
                  <Plus size={22} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-45" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="fade-in">
                <p className="pb-6 text-muted">{f.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
