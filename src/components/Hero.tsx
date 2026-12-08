"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { hero } from "@/content/en";
import { site, waLink, formatINR } from "@/config/site";
import { Ornament, Corners, WhatsAppIcon } from "./ui";
import { SplitText } from "./motion";
import Flow from "./Flow";

const facts = [
  ["One clear fee", `${formatINR(site.consultationFee)} per consultation, remedies included`],
  ["In person or online", "Meet in Bhubaneswar or join from anywhere"],
  ["Flexible booking", "Reschedule free with 24 hours' notice"],
];

// fixed positions so server and client render the same sparkles
const sparkles = [
  [8, 22, 0], [18, 70, 2.5], [30, 12, 5], [72, 18, 1.2], [84, 64, 3.6], [92, 30, 6], [62, 82, 4.4], [44, 90, 1.8],
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const textY = useTransform(p, [0, 1], [0, -120]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-10"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_35%,var(--color-wine-deep)_0%,var(--color-wine)_28%,var(--color-noir)_72%)]" />
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-20" />

      <Flow className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      {sparkles.map(([x, y, d], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="sparkle absolute -z-10 text-gold-soft"
          style={{ left: `${x}%`, top: `${y}%`, "--d": `${d}s` } as CSSProperties}
        >
          ✦
        </span>
      ))}

      <motion.div style={{ y: textY }} className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.02em" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-lg text-gold-soft italic sm:text-2xl"
        >
          {hero.subline}
        </motion.p>
        <h1 className="mt-6 font-display leading-[0.95] text-ivory">
          <span className="sr-only">{site.name}: {hero.title}</span>
          <span aria-hidden="true" className="block text-[clamp(2.9rem,10vw,7.5rem)]">
            <SplitText text="Angelic guidance" onLoad delay={0.3} />
          </span>
          <span aria-hidden="true" className="block text-[clamp(2.3rem,8vw,6rem)] text-gold italic">
            <SplitText text="for love, abundance" onLoad delay={0.55} />
          </span>
          <span aria-hidden="true" className="block text-[clamp(2.3rem,8vw,6rem)]">
            <SplitText text="and harmony" onLoad delay={0.8} />
          </span>
        </h1>
        <Ornament trigger="load" className="mt-8" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          className="flex flex-col items-center"
        >
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-smoke">{hero.body}</p>
          <div className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <a href="#contact" className="btn btn-gold group">
              Book a consultation, {formatINR(site.consultationFee)}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">✦</span>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <WhatsAppIcon width={18} height={18} /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>

      <a href="#glance" aria-label="Scroll to learn more" className="mx-auto mt-10 flex flex-col items-center gap-2 text-sm text-smoke hover:text-gold-soft">
        Scroll
        <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-line" />
      </a>

      <div className="relative mx-auto mt-10 w-full max-w-5xl px-5">
        <ul className="frame relative grid bg-noir/70 backdrop-blur-sm sm:grid-cols-3">
          <Corners />
          {facts.map(([t, d], i) => (
            <li key={t} className={`reveal px-8 py-7 text-center ${i ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`} style={{ "--delay": `${i * 120}ms` } as CSSProperties}>
              <span className="block font-display text-xl text-gold-soft">{t}</span>
              <span className="mt-1 block text-smoke">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
