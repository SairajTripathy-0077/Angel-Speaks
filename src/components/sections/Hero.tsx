"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Balatro, TypewriterText } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const typographyRef = useRef<HTMLHeadingElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Typography tracking away
      gsap.to(typographyRef.current, {
        y: -200,
        opacity: 0,
        scale: 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Foreground scales up and fades out
      gsap.to(foregroundRef.current, {
        scale: 1.5,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-balatro-bg"
    >
      {/* Balatro Animated Background */}
      <div className="absolute inset-0 z-0 opacity-90">
        <Balatro
          color1="#d9382e"
          color2="#2e5c8a"
          color3="#111216"
          isRotate={true}
          mouseInteraction={true}
          pixelFilter={700}
        />
      </div>

      {/* Foreground Interactive SVG Cards/Elements */}
      <div
        ref={foregroundRef}
        className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-20"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-[1400px]">
          {/* Center geometric star */}
          <path
            d="M100 20 L115 85 L180 100 L115 115 L100 180 L85 115 L20 100 L85 85 Z"
            fill="none"
            stroke="#f4f4f5"
            strokeWidth="0.5"
            className="animate-[spin_60s_linear_infinite]"
          />
          {/* Card outlines */}
          <rect
            x="20"
            y="30"
            width="40"
            height="60"
            rx="2"
            fill="none"
            stroke="#f4f4f5"
            strokeWidth="0.5"
            transform="rotate(-15 40 60)"
          />
          <rect
            x="140"
            y="110"
            width="40"
            height="60"
            rx="2"
            fill="none"
            stroke="#f4f4f5"
            strokeWidth="0.5"
            transform="rotate(25 160 140)"
          />
        </svg>
      </div>

      <div className="relative z-20 text-center px-4 w-full max-w-7xl mx-auto flex flex-col items-center mt-12 md:mt-0">
        <h1
          ref={typographyRef}
          className="text-massive font-serif font-bold text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] mix-blend-normal uppercase leading-[0.85] mb-6 md:mb-8 tracking-tight"
        >
          ANGEL<br />SPEAKS
        </h1>

        <div className="text-xs sm:text-sm md:text-lg lg:text-xl font-serif font-medium uppercase tracking-[0.15em] sm:tracking-[0.25em] md:tracking-[0.3em] mb-12 md:mb-20 h-auto sm:h-12 z-30 text-balatro-light w-full px-2">
          <TypewriterText text="Divine Healing & Astrological Guidance" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 z-30 w-full sm:w-auto px-4 sm:px-0"
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 sm:px-10 py-4 sm:py-5 bg-balatro-red text-balatro-light font-bold tracking-widest uppercase hover:bg-balatro-gold transition-colors duration-300 w-full sm:w-auto text-center rounded-none shadow-[4px_4px_0_rgba(0,0,0,1)] hover:shadow-[8px_8px_0_rgba(0,0,0,1)] relative overflow-hidden group border border-balatro-dark text-sm sm:text-base"
          >
            Explore Services
          </motion.a>

          <motion.a
            href="#products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 sm:px-10 py-4 sm:py-5 bg-balatro-dark text-balatro-gold font-bold tracking-widest uppercase hover:bg-balatro-blue hover:text-balatro-light transition-colors duration-300 w-full sm:w-auto text-center rounded-none shadow-[4px_4px_0_rgba(230,167,39,0.5)] border border-balatro-gold text-sm sm:text-base"
          >
            Shop Products
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
