"use client";

import { useEffect, useRef } from "react";

// Drifting motes of gold light (after Aceternity Sparkles). Decorative only;
// with reduced motion they are drawn once and stay still.
export default function Sparkles({ density = 70, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const colors = [css.getPropertyValue("--color-accent"), css.getPropertyValue("--color-ink-2")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    type Mote = { x: number; y: number; r: number; vy: number; vx: number; t: number; c: string };
    let motes: Mote[] = [];

    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((density * w * h) / (1280 * 800));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3,
        vy: -(Math.random() * 0.25 + 0.05), vx: (Math.random() - 0.5) * 0.12,
        t: Math.random() * Math.PI * 2, c: colors[Math.random() < 0.7 ? 0 : 1],
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        if (!still) {
          m.x += m.vx; m.y += m.vy; m.t += 0.02;
          if (m.y < -4) { m.y = h + 4; m.x = Math.random() * w; }
        }
        ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(m.t));
        ctx.fillStyle = m.c;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    const ro = new ResizeObserver(() => { size(); if (still) draw(); });
    ro.observe(canvas);
    // pause while off screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
