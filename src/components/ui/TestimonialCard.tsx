'use client';

import { Star } from "lucide-react";
import { TestimonialItem } from "@/types";

export default function TestimonialCard({
  name,
  role,
  text,
  rating,
}: Omit<TestimonialItem, "id">) {
  return (
    <div className="w-[320px] sm:w-[360px] md:w-[390px] flex-shrink-0 bg-balatro-dark/95 backdrop-blur-md p-5 sm:p-6 rounded-xl border border-white/10 hover:border-balatro-gold/50 transition-all duration-300 group/card relative shadow-md hover:shadow-[0_8px_30px_rgba(230,167,39,0.12)] hover:-translate-y-1 cursor-grab active:cursor-grabbing flex flex-col justify-between">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-balatro-gold/5 rounded-bl-full blur-xl group-hover/card:bg-balatro-red/10 transition-colors duration-500 pointer-events-none" />

      {/* Top Header: Star Rating & Decorative Quote */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className="fill-balatro-gold text-balatro-gold drop-shadow-[0_0_6px_rgba(230,167,39,0.4)]"
            />
          ))}
        </div>
        <span className="text-balatro-gold/30 font-serif text-3xl font-bold leading-none select-none">
          &rdquo;
        </span>
      </div>

      {/* Body: Compact, readable quote */}
      <p className="text-balatro-light/85 text-sm sm:text-[14px] leading-relaxed font-sans font-light mb-4 min-h-[58px] relative z-10 line-clamp-3">
        &ldquo;{text}&rdquo;
      </p>

      {/* Footer: Compact Author Credentials */}
      <div className="flex items-center gap-3 pt-3.5 border-t border-white/5 relative z-10">
        <div className="w-8 h-8 rounded-full bg-balatro-blue/20 border border-balatro-blue/40 flex items-center justify-center text-balatro-gold font-serif font-bold text-xs shrink-0">
          {name.charAt(0)}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-xs sm:text-sm font-semibold text-balatro-light group-hover/card:text-balatro-gold transition-colors tracking-wide truncate">
            {name}
          </span>
          <span className="text-[10px] sm:text-[11px] text-balatro-blue uppercase tracking-widest font-mono truncate">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}
