"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useTransform, useSpring } from "framer-motion";

// Honour the visitor's reduced-motion setting everywhere.
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Moves its children on the y axis at a different speed from the page (depth).
export function Parallax({ children, distance = 60, className = "" }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(useSpring(scrollYProgress, { stiffness: 120, damping: 30 }), [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
