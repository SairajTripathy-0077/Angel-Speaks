"use client";

import type { CSSProperties } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Flowing gold ribbons: simple curvy lines that draw in on load
// and drift apart as the page scrolls.
const upper = [
  "M-60 190 C 200 60, 480 310, 760 175 S 1220 40, 1500 165",
  "M-60 228 C 210 104, 490 345, 770 212 S 1230 82, 1500 205",
  "M-60 262 C 220 150, 500 378, 780 248 S 1240 126, 1500 244",
];
const lower = [
  "M-60 640 C 250 500, 420 780, 720 615 S 1180 395, 1500 535",
  "M-60 676 C 260 545, 440 815, 740 650 S 1200 440, 1500 575",
];
const curls = [
  "M720 615 C 742 572, 800 590, 786 626 C 776 650, 744 640, 752 622",
  "M770 212 C 750 250, 694 236, 706 202 C 714 180, 744 188, 738 204",
];

export default function Flow({ className = "" }: { className?: string }) {
  const { scrollY } = useScroll();
  const s = useSpring(scrollY, { stiffness: 80, damping: 25 });
  const up = useTransform(s, [0, 800], [0, -120]);
  const down = useTransform(s, [0, 800], [0, 90]);
  const d = (sec: number) => ({ "--d": `${sec}s` }) as CSSProperties;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      className={`draw text-accent ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <motion.g style={{ y: up }}>
        {upper.map((p, i) => (
          <path key={p} d={p} pathLength={1} strokeWidth={1.2 - i * 0.3} strokeOpacity={0.7 - i * 0.2} style={d(0.1 + i * 0.25)} />
        ))}
        <path d={curls[1]} pathLength={1} strokeWidth="1" strokeOpacity="0.6" style={d(1.4)} />
      </motion.g>
      <motion.g style={{ y: down }}>
        {lower.map((p, i) => (
          <path key={p} d={p} pathLength={1} strokeWidth={1.2 - i * 0.4} strokeOpacity={0.65 - i * 0.25} style={d(0.4 + i * 0.25)} />
        ))}
        <path d={curls[0]} pathLength={1} strokeWidth="1" strokeOpacity="0.6" style={d(1.6)} />
      </motion.g>
    </svg>
  );
}
