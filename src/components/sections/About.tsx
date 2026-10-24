"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { ScrollReveal } from "@/components/ui";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center bg-balatro-bg py-28 md:py-36 border-t-2 border-balatro-gold/20 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-balatro-blue/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[550px] h-[550px] bg-balatro-red/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-balatro-gold/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-balatro-gold/10 border border-balatro-gold/30 text-balatro-gold text-xs font-mono tracking-[0.2em] uppercase mb-4"
          >
            Founder & Celestial Guide
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-balatro-light font-bold mb-4"
          >
            Meet <span className="text-balatro-gold">Chintoo Mohanty</span>
          </motion.h2>
          <div className="w-24 h-1 bg-balatro-red mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-balatro-light/70 font-light max-w-2xl mx-auto leading-relaxed"
          >
            A dedicated conduit of angelic frequency, ancient astrological wisdom, and transformative soul healing.
          </motion.p>
        </div>

        {/* Story Narrative with ScrollReveal */}
        <div className="relative mb-16 md:mb-20">
          <div className="border-l-4 border-balatro-red pl-6 md:pl-10 space-y-6">
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              wordAnimationEnd="bottom center"
              textClassName="text-xl md:text-2xl text-balatro-light leading-relaxed font-light"
            >
              Welcome to Angel Speaks—a sacred sanctuary where divine communion meets profound, tangible transformation.
            </ScrollReveal>

            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              wordAnimationEnd="bottom center"
              textClassName="text-base md:text-lg text-balatro-light/85 leading-relaxed font-light"
            >
              For years, Chintoo Mohanty has walked the path of the intuitive channel and metaphysical practitioner, dedicating her life to bridging celestial dimensions with our earthly reality. Her journey began with an innate sensitivity to subtle vibrational frequencies—a calling to interpret the gentle, unseen signs that archangels and spirits place along our everyday paths.
            </ScrollReveal>

            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              wordAnimationEnd="bottom center"
              textClassName="text-base md:text-lg text-balatro-light/80 leading-relaxed font-light"
            >
              Rather than viewing spirituality as an abstract retreat, Chintoo approaches it as an empowering science of consciousness. By weaving together the deep karmic insights of Lal Kitab astrology, the transformative potency of Kundalini and Chakra balancing, and direct angelic communication, she guides individuals through life&apos;s most testing trials—whether healing ancestral wounds, breaking cycles of heartbreak, or awakening personal spiritual sovereignty.
            </ScrollReveal>

            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              wordAnimationEnd="bottom center"
              textClassName="text-base md:text-lg text-balatro-light/80 leading-relaxed font-light"
            >
              Driven by a mission to make sacred wisdom accessible to all, Chintoo authored and published international oracle card decks like &apos;Catch That Sign&apos;, &apos;Animal Whispers&apos;, and &apos;Nature&apos;s Angel Cards&apos;. Each creation serves as a dedicated portal, allowing seekers everywhere to tap into higher guidance and feel the comforting presence of divine guardians in their daily lives.
            </ScrollReveal>
          </div>
        </div>

        {/* Featured Philosophy Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-r from-balatro-dark via-balatro-dark/95 to-balatro-dark p-8 md:p-12 rounded-2xl border-2 border-balatro-gold/40 shadow-[0_0_40px_rgba(230,167,39,0.1)] text-center max-w-4xl mx-auto overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-balatro-gold/5 rounded-bl-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-balatro-red/5 rounded-tr-full blur-2xl pointer-events-none" />

          <Quote className="w-10 h-10 text-balatro-gold/30 mx-auto mb-4" />

          <blockquote className="font-serif text-lg md:text-2xl text-balatro-light/95 italic leading-relaxed mb-6 font-light">
            &ldquo;When you attune your heart to the subtle whispers of the angelic realm, confusion dissolves into certainty, fear dissolves into faith, and you awaken to the divine miracle that you are.&rdquo;
          </blockquote>

          <div className="flex flex-col items-center">
            <span className="font-serif font-bold text-balatro-gold tracking-widest uppercase text-sm md:text-base">
              Chintoo Mohanty
            </span>
            <span className="text-xs text-balatro-blue uppercase tracking-widest font-mono mt-1">
              Spiritual Alchemist & Founder, Angel Speaks
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
