"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { CalendarCheck, MessagesSquare, Sparkles } from "lucide-react";
import { steps } from "@/content/en";
import { SectionHeading } from "./ui";

const icons = [CalendarCheck, MessagesSquare, Sparkles];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const [reached, setReached] = useState(0); // how many steps the line has reached
  useMotionValueEvent(progress, "change", (v) => setReached(v > 0.85 ? 3 : v > 0.45 ? 2 : v > 0.05 ? 1 : 0));

  return (
    <section aria-labelledby="how-title" className="relative isolate overflow-hidden bg-noir-2 py-24 md:py-32">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading id="how-title" title="How a consultation works" ghost="Three steps" />
        <div ref={ref} className="relative">
          {/* desktop: curvy thread drawn by scroll */}
          <svg aria-hidden="true" viewBox="0 0 900 80" preserveAspectRatio="none" className="absolute top-0 left-[16%] hidden h-20 w-[68%] md:block" fill="none" strokeWidth="1.25">
            <path d="M0 40 C 110 -10, 190 90, 300 40 S 490 -10, 600 40 S 790 90, 900 40" stroke="var(--color-line)" />
            <motion.path d="M0 40 C 110 -10, 190 90, 300 40 S 490 -10, 600 40 S 790 90, 900 40" stroke="var(--color-gold)" style={{ pathLength: progress }} />
          </svg>
          {/* mobile: vertical thread */}
          <div aria-hidden="true" className="absolute top-10 bottom-10 left-10 w-px bg-line md:hidden">
            <motion.div className="h-full w-full origin-top bg-gold" style={{ scaleY: progress }} />
          </div>

          <ol className="relative grid gap-14 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => {
              const Icon = icons[i];
              const lit = reached > i;
              return (
                <li key={s.title} className="flex gap-6 md:flex-col md:items-center md:text-center">
                  <motion.span
                    animate={{ scale: lit ? 1 : 0.85, boxShadow: lit ? "0 0 40px -6px rgba(201,164,92,0.65)" : "0 0 0 0 rgba(0,0,0,0)" }}
                    transition={{ duration: 0.5 }}
                    className={`relative grid h-20 w-20 shrink-0 place-items-center rounded-full border bg-noir-2 transition-colors duration-500 ${lit ? "border-gold text-gold" : "border-line text-smoke"}`}
                  >
                    <Icon size={30} strokeWidth={1.1} aria-hidden="true" />
                    <span className={`absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full font-display text-sm transition-colors duration-500 ${lit ? "bg-gold text-noir" : "bg-line text-ivory"}`}>
                      {i + 1}
                    </span>
                  </motion.span>
                  <div className={`transition-opacity duration-700 md:mt-4 ${lit ? "opacity-100" : "opacity-50"}`}>
                    <h3 className="font-display text-3xl text-ivory">{s.title}</h3>
                    <p className="mt-2 max-w-xs leading-relaxed text-smoke">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
