"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/content/model";
import { SectionHeading } from "./ui";

// Curvy mosaic: shapes repeat so the wall never looks like a plain grid.
const shapes = ["arch aspect-[3/4]", "rounded-[var(--radius-card)] aspect-square", "rounded-[var(--radius-card)] aspect-[4/5]", "rounded-[999px] aspect-square", "rounded-[var(--radius-card)] aspect-[3/4]"];

export default function Gallery({ items, intro }: { items: GalleryItem[]; intro: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open === null) {
      if (d.open) d.close();
    } else if (!d.open) d.showModal();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, items.length]);

  if (!items.length) return null;
  const current = open === null ? null : items[open];
  const nav = "grid h-12 w-12 place-items-center rounded-full border border-rule bg-paper/80 text-ink-2 transition-colors hover:border-accent hover:text-ink active:scale-95";

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-[var(--section-gap-s)]">
      <div className="container">
        <SectionHeading id="gallery-title" title="Gallery" intro={intro} />
        <ul className="columns-2 gap-4 md:columns-3 md:gap-6">
          {items.map((g, i) => (
            <li key={g.id} className="scroll-rise mb-4 break-inside-avoid md:mb-6" style={{ "--i": i } as CSSProperties}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left"
                aria-label={g.caption ? `Open photo: ${g.caption}` : `Open photo ${i + 1}`}
              >
                <span className={`relative block overflow-hidden border border-rule ${shapes[i % shapes.length]}`}>
                  <Image
                    src={g.photo}
                    alt={g.caption}
                    fill
                    sizes="(min-width: 768px) 30vw, 46vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-paper)_0%,transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-80" />
                </span>
                {g.caption && <span className="mt-2 block px-2 text-sm text-muted">{g.caption}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        aria-label="Photo viewer"
        className="m-auto h-[min(90svh,56rem)] w-[min(94vw,72rem)] max-w-none overflow-visible bg-transparent p-0 text-ink backdrop:bg-paper/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="relative flex h-full flex-col">
            <div className="relative flex-1 overflow-hidden rounded-[var(--radius-card)] border border-rule">
              <Image src={current.photo} alt={current.caption} fill sizes="94vw" className="object-contain" />
            </div>
            {current.caption && <figcaption className="mt-3 text-center text-ink-2">{current.caption}</figcaption>}
            <div className="absolute top-3 right-3 flex gap-2">
              <button type="button" onClick={() => setOpen(null)} className={nav} aria-label="Close photo">
                <X size={20} />
              </button>
            </div>
            {items.length > 1 && (
              <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                <button type="button" onClick={() => setOpen((open! - 1 + items.length) % items.length)} className={nav} aria-label="Previous photo">
                  <ChevronLeft size={22} />
                </button>
                <button type="button" onClick={() => setOpen((open! + 1) % items.length)} className={nav} aria-label="Next photo">
                  <ChevronRight size={22} />
                </button>
              </div>
            )}
          </figure>
        )}
      </dialog>
    </section>
  );
}
