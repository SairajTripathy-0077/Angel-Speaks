"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/en";

export default function Header({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      setScrolled(scrollY > 24);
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

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-noir/95 backdrop-blur" : ""}`}>
      <div ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-gold" />
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href={`${prefix}#top`} className="font-display text-xl tracking-[0.18em] text-gold-soft sm:text-2xl">
          ANGEL SPEAKS
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={prefix + item.href} className="text-[0.95rem] text-smoke transition hover:text-ivory">
              {item.label}
            </a>
          ))}
          <a href={`${prefix}#contact`} className="btn btn-gold min-h-11">
            Book consultation
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-12 w-12 place-items-center text-gold-soft lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} strokeWidth={1.25} /> : <Menu size={26} strokeWidth={1.25} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-5 pb-8 lg:hidden">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={prefix + item.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-display text-2xl text-ivory">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`${prefix}#contact`} onClick={() => setOpen(false)} className="btn btn-gold mt-6 w-full">
            Book consultation
          </a>
        </nav>
      )}
    </header>
  );
}
