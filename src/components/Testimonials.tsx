"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/content/en";
import { SectionHeading, Corners } from "./ui";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = testimonials.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n]);

  const t = testimonials[i];
  return (
    <section id="testimonials" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading title="What clients say" ghost="Kind words" />
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="frame reveal relative bg-noir-2 px-6 py-14 text-center sm:px-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <Corners />
          <span aria-hidden="true" className="font-display text-7xl leading-none text-gold/50">&ldquo;</span>
          <figure key={i} aria-live={paused ? "polite" : "off"} className="animate-[fade_.6s_ease-out]">
            <blockquote className="mx-auto max-w-2xl font-display text-2xl leading-relaxed text-ivory italic sm:text-3xl">{t.quote}</blockquote>
            <figcaption className="mt-6 text-smoke">
              {t.name}, {t.place}
              {t.sample && <span className="ml-2 border border-line px-2 py-0.5 text-xs text-gold">Sample</span>}
            </figcaption>
          </figure>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-line text-gold hover:border-gold">
              <ChevronLeft size={20} strokeWidth={1.25} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Show testimonial ${k + 1} of ${n}`}
                  aria-current={k === i}
                  className="grid h-11 w-6 place-items-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-gold" : "w-1.5 bg-smoke/50"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-line text-gold hover:border-gold">
              <ChevronRight size={20} strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
