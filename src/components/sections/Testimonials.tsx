"use client";

import React from "react";
import { TESTIMONIALS } from "@/data";
import { TestimonialCard } from "@/components/ui";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-28 bg-balatro-bg relative overflow-hidden border-t-2 border-balatro-gold/20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,56,46,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6 mb-14 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-balatro-light mb-4 font-bold tracking-tight">
          Words of <span className="text-balatro-gold italic">Devotion</span>
        </h2>
        <div className="w-20 h-1 bg-balatro-red mx-auto" />
      </div>

      {/* Infinite Carousel Container */}
      <div className="relative w-full overflow-hidden group">
        {/* Fade overlays for the edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-48 bg-gradient-to-r from-balatro-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-48 bg-gradient-to-l from-balatro-bg to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee group-hover:pause-marquee flex gap-5 px-3">
          {/* First sequence */}
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={`first-${t.id}`} {...t} />
          ))}
          {/* Second duplicate sequence for seamless looping */}
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={`second-${t.id}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
