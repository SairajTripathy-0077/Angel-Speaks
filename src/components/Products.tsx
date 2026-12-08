"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { waLink, formatINR } from "@/config/site";
import { KINDS, type Product, type SiteView } from "@/content/model";
import { SectionHeading, WhatsAppIcon } from "./ui";
import ProductArt from "./ProductArt";

const kindLabel = (k: Product["kind"]) => KINDS.find((x) => x.value === k)?.label ?? "";

// Lean toward the pointer; CSS reads --rx/--ry for the tilt and --mx for the sheen.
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

export default function Products({ site, items, intro }: { site: SiteView; items: Product[]; intro: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="collection" aria-labelledby="collection-title" className="rail-pin py-[var(--section-gap-s)]">
      <div className="rail-stage container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="collection-title" title="Collection" align="start" intro={intro} />
          <div className="rail-arrows mb-12 hidden gap-3 md:flex">
            <button type="button" onClick={() => move(-1)} aria-label="Scroll the collection back" className="grid h-12 w-12 place-items-center rounded-full border border-rule text-accent transition-colors hover:border-accent active:scale-95">
              <ChevronLeft size={22} strokeWidth={1.25} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Scroll the collection forward" className="grid h-12 w-12 place-items-center rounded-full border border-rule text-accent transition-colors hover:border-accent active:scale-95">
              <ChevronRight size={22} strokeWidth={1.25} />
            </button>
          </div>
        </div>

        <ul ref={rail} className="rail rail-track -mx-[var(--gutter)] flex gap-5 overflow-x-auto px-[var(--gutter)] pt-2 pb-6" aria-label="The collection, scroll sideways">
          {items.map((it, i) => {
            const label = kindLabel(it.kind);
            return (
              <li
                key={it.id}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                className="reveal tilt sheen frame flex w-[78%] shrink-0 flex-col bg-paper-2 p-4 text-center hover:border-accent/60 sm:w-[46%] lg:w-[calc((100%-3.75rem)/4)]"
                style={{ "--delay": `${(i % 4) * 90}ms` } as CSSProperties}
              >
                <div className="arch relative aspect-[4/5] overflow-hidden border border-rule bg-[radial-gradient(circle_at_50%_40%,var(--color-wine-deep)_0%,var(--color-paper-3)_40%,var(--color-paper)_80%)] px-8 pt-14 pb-12">
                  {it.photo ? (
                    <Image src={it.photo} alt={it.name} fill sizes="(min-width: 1024px) 18rem, 78vw" className="object-cover" />
                  ) : (
                    <ProductArt kind={it.kind} />
                  )}
                  <span className="num absolute bottom-4 left-1/2 -translate-x-1/2 rounded-[var(--radius-pill)] border border-rule bg-paper/85 px-4 py-1 text-sm text-ink-2">{formatINR(it.price)}</span>
                </div>
                <p className="mt-4 text-sm text-accent">{label}</p>
                <h3 className="mt-1 text-2xl text-ink">{it.name}</h3>
                <a
                  href={waLink(`Hi, I'd like to enquire about ${it.name} (${label}) from ${site.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${it.name} on WhatsApp`}
                  className="btn btn-line mt-5 w-full no-underline"
                >
                  <WhatsAppIcon width={16} height={16} /> Enquire
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
