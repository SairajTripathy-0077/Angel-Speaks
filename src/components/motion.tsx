"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";

// Honour the visitor's reduced-motion setting everywhere.
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const ease = [0.22, 1, 0.36, 1] as const;

// Words rise out of a mask one after another. Screen readers get the plain text.
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.07,
  onLoad = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  onLoad?: boolean; // animate on mount instead of when scrolled into view
}) {
  const words = text.split(" ");
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };
  return (
    <motion.span className={className} initial="hide" {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hide: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } } }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

// Section-scoped scroll progress (0 → 1 while the element crosses the viewport).
export function useSectionProgress(offset: ["start end" | "start 0.8" | "start start", "end start" | "end 0.5" | "end end"] = ["start end", "end start"]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, progress: useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 }) };
}

// Huge outlined word behind a heading, sliding sideways as you scroll.
export function GhostWord({ word, className = "" }: { word: string; className?: string }) {
  const { ref, progress } = useSectionProgress();
  const x = useTransform(progress, [0, 1], ["12%", "-12%"]);
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -z-10 overflow-hidden select-none ${className}`}>
      <motion.div
        style={{ x }}
        className="text-center font-display text-[clamp(5rem,19vw,17rem)] leading-none whitespace-nowrap text-transparent italic [-webkit-text-stroke:1px_rgb(201_164_92_/_0.22)]"
      >
        {word}
      </motion.div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

// Text that lights up word by word as it scrolls through the viewport.
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

// Moves its children on the y axis at a different speed from the page (depth).
export function Parallax({ children, distance = 80, className = "" }: { children: ReactNode; distance?: number; className?: string }) {
  const { ref, progress } = useSectionProgress();
  const y = useTransform(progress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
