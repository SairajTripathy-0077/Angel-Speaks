"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { services, products } from "@/content/en";
import { site } from "@/config/site";

// Only real facts. Years shows once it's filled in site.ts.
const years = Number(site.founder.yearsOfExperience);
const decks = products.groups.find((g) => g.title === "Angel Card Decks")?.items.length ?? 0;
const stats = [
  ...(Number.isFinite(years) ? [{ value: years, suffix: "+", label: "years of practice" }] : []),
  { value: services.length, suffix: "", label: "guidance services" },
  { value: decks, suffix: "", label: "original angel card decks" },
  { value: site.consultationFee, prefix: "₹", suffix: "", label: "one consultation fee" },
];

function Count({ to, prefix = "", suffix }: { to: number; prefix?: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => `${prefix}${n.toLocaleString("en-IN")}${suffix}`;

  // Server HTML shows the final value; the count-up only runs in the browser.
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = fmt(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);

  return <span ref={ref}>{fmt(to)}</span>;
}

export default function Stats() {
  return (
    <section id="glance" aria-label="Angel Speaks at a glance" className="border-y border-line bg-noir-2">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`reveal flex flex-col-reverse px-4 py-10 text-center ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`} style={{ "--delay": `${i * 100}ms` } as CSSProperties}>
            <dt className="mt-2 text-sm text-smoke sm:text-base">{s.label}</dt>
            <dd className="font-display text-4xl text-gold-soft sm:text-5xl">
              <Count to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
