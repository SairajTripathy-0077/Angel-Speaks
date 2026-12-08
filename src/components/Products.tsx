"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import type { PointerEvent } from "react";
import { products } from "@/content/en";
import { waLink, formatINR } from "@/config/site";
import { SectionHeading, WhatsAppIcon } from "./ui";
import ProductArt from "./ProductArt";

const kinds = { "Angel Card Decks": "deck", "Angel Tees": "tee", Perfumes: "perfume" } as const;
const items = products.groups.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title, price: g.price })));
const tabs = [{ value: "all", label: "All" }, ...products.groups.map((g) => ({ value: g.title, label: g.title }))];

// Tilt toward the pointer; CSS reads --rx/--ry/--mx for rotation and sheen.
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
}
function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
}

function Grid({ list }: { list: typeof items }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((it, i) => (
        <motion.li
          key={it.name}
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.7, delay: (i % 4) * 0.09, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={tilt}
          onPointerLeave={untilt}
          className="tilt sheen frame group flex flex-col bg-noir p-5 hover:border-gold/60"
        >
          <div className="relative aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_40%,var(--color-wine)_0%,var(--color-noir-2)_70%)] p-6 transition duration-500 group-hover:scale-[1.02]">
            <ProductArt kind={kinds[it.group as keyof typeof kinds]} />
            <span className="absolute top-3 right-3 bg-noir/80 px-2.5 py-1 text-sm text-gold-soft">{formatINR(it.price)}</span>
          </div>
          <p className="mt-4 text-sm text-gold">{it.group}</p>
          <h3 className="mt-1 font-display text-2xl text-ivory">{it.name}</h3>
          <p className="mt-1 flex-1 leading-relaxed text-smoke">{it.note}</p>
          <a
            href={waLink(`Hi, I'd like to enquire about ${it.name} (${it.group}) from Angel Speaks.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${it.name} on WhatsApp`}
            className="btn btn-line mt-5 w-full"
          >
            <WhatsAppIcon width={16} height={16} /> Enquire
          </a>
        </motion.li>
      ))}
    </ul>
  );
}

export default function Products() {
  return (
    <section id="collection" className="relative isolate overflow-hidden bg-noir-2 py-24 md:py-28">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title={products.heading} intro={products.intro} ghost="Collection" />
        <Tabs.Root defaultValue="all" className="reveal">
          <Tabs.List aria-label="Filter the collection" className="no-scrollbar -mx-5 mb-10 flex justify-start gap-2 overflow-x-auto px-5 sm:justify-center">
            {tabs.map((t) => (
              <Tabs.Trigger
                key={t.value}
                value={t.value}
                className="min-h-11 shrink-0 rounded-full border border-line px-5 text-smoke transition hover:text-ivory data-[state=active]:border-gold data-[state=active]:bg-gold data-[state=active]:text-noir"
              >
                {t.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {tabs.map((t) => (
            <Tabs.Content key={t.value} value={t.value} className="data-[state=active]:animate-[fade_.4s_ease-out]">
              <Grid list={t.value === "all" ? items : items.filter((i) => i.group === t.value)} />
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
