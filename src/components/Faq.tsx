"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqs } from "@/content/en";
import { SectionHeading } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="relative isolate bg-noir-2 py-24 md:py-28">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading title="Questions" />
        <Accordion.Root type="single" collapsible className="reveal border-t border-line">
          {faqs.map((f, i) => (
            <Accordion.Item key={f.q} value={`q${i}`} className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-xl text-ivory hover:text-gold-soft sm:text-2xl">
                  {f.q}
                  <Plus size={22} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-gold transition-transform duration-300 group-data-[state=open]:rotate-45" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="acc-content">
                <p className="max-w-prose pb-6 leading-relaxed text-smoke">{f.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
