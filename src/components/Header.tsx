"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/en";
import { Star } from "./ui";

export default function Header({ home = true, hasGallery = false }: { home?: boolean; hasGallery?: boolean }) {
  // the gallery link appears once the gallery has photos
  const links = hasGallery ? nav.flatMap((n) => (n.href === "#about" ? [n, { label: "Gallery", href: "#gallery" }] : [n])) : nav;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      setScrolled(scrollY > 40);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const prefix = home ? "" : "/";
  const solid = scrolled || open || !home;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div
        className={`relative mx-auto max-w-[var(--container)] overflow-hidden border transition-[background-color,border-color,box-shadow] duration-500 ${open ? "rounded-[var(--radius-card)]" : "rounded-[var(--radius-pill)]"} ${solid ? "border-rule bg-paper/85 shadow-[0_20px_60px_-30px_var(--color-glow)] backdrop-blur-md" : "border-transparent"}`}
      >
        <div ref={bar} aria-hidden="true" className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-accent" />
        <div className="flex h-14 items-center justify-between pr-2 pl-5 md:h-16 md:pl-7">
          {/* the hero carries the big wordmark; this one appears once it has scrolled away */}
          <a
            href={`${prefix}#top`}
            className={`flex items-center gap-2 font-royal font-bold text-xl text-ink no-underline transition-opacity duration-300 hover:text-ink-2 md:text-2xl ${solid ? "opacity-100" : "opacity-0 focus-visible:opacity-100"}`}
          >
            <Star className="h-3.5 w-3.5 text-accent" /> Angel Speaks
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((item) => (
              <a key={item.href} href={prefix + item.href} className="rounded-[var(--radius-pill)] px-4 py-2 text-muted no-underline transition-colors hover:bg-paper-3 hover:text-ink">
                {item.label}
              </a>
            ))}
            <a href={`${prefix}#contact`} className="btn btn-gold ml-3 min-h-11 no-underline">
              Book
            </a>
          </nav>

          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full text-ink-2 hover:bg-paper-3 hover:text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} strokeWidth={1.25} /> : <Menu size={24} strokeWidth={1.25} />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="fade-in px-5 pb-6 lg:hidden">
            <ul>
              {links.map((item) => (
                <li key={item.href}>
                  <a href={prefix + item.href} onClick={() => setOpen(false)} className="block border-t border-rule py-4 font-display text-3xl text-ink no-underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`${prefix}#contact`} onClick={() => setOpen(false)} className="btn btn-gold mt-4 w-full no-underline">
              Book a consultation
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
