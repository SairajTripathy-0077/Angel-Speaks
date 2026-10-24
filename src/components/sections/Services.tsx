"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useRef } from "react";
import { SERVICES, FEATURED_OFFERING, WHATSAPP_CONTACT_NUMBER } from "@/data";
import { ServiceCategory } from "@/types";

function ServiceIcon({ type }: { type: ServiceCategory }) {
  if (type === "chakra") {
    return (
      <svg
        viewBox="0 0 100 100"
        className="w-12 h-12 text-balatro-gold mb-6 animate-[spin_10s_linear_infinite]"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,10" />
        <path d="M50 10 L50 90 M10 50 L90 50 M20 20 L80 80 M20 80 L80 20" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (type === "stars") {
    return (
      <svg
        viewBox="0 0 100 100"
        className="w-12 h-12 text-balatro-blue mb-6"
        aria-hidden="true"
      >
        <path
          d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="animate-pulse"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className="w-12 h-12 text-balatro-red mb-6"
      aria-hidden="true"
    >
      <rect
        x="20"
        y="10"
        width="40"
        height="60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        transform="rotate(-15 40 40)"
      />
      <rect
        x="40"
        y="20"
        width="40"
        height="60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        transform="rotate(10 60 50)"
        className="animate-pulse"
      />
    </svg>
  );
}

export default function Services() {
  const container = useRef<HTMLElement>(null);

  const handleBook = (serviceName: string) => {
    const message = encodeURIComponent(`Hi, I am interested in booking a session for ${serviceName}.`);
    window.open(`https://wa.me/${WHATSAPP_CONTACT_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <section
      id="services"
      ref={container}
      className="py-32 relative bg-balatro-bg z-10 border-t-2 border-balatro-gold/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="relative mb-24 text-center">
          <h3 className="text-5xl md:text-7xl font-serif text-balatro-light relative z-10">
            Offerings
          </h3>
          <div className="w-32 h-1 bg-balatro-gold mx-auto mt-6" />
        </div>

        {/* Grid Layout without boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-32">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className="flex flex-col items-start border-l-2 border-balatro-dark pl-6 hover:border-balatro-gold transition-colors duration-300"
            >
              <ServiceIcon type={service.icon} />

              <h3 className="text-2xl font-serif mb-2 text-balatro-light">
                {service.name}
              </h3>
              <p className="font-mono text-lg tracking-wide mb-8 text-balatro-gold">
                {service.price}
              </p>

              <button
                type="button"
                onClick={() => handleBook(service.name)}
                className="mt-auto group flex items-center gap-3 font-bold tracking-widest uppercase text-sm text-balatro-light hover:text-balatro-gold transition-colors"
              >
                <MessageCircle size={16} className="group-hover:text-balatro-gold" />
                Book Session
              </button>
            </motion.div>
          ))}
        </div>

        {/* Premium Full-Width Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative w-full py-24 border-y-2 border-balatro-gold flex flex-col md:flex-row items-center justify-between gap-12 bg-balatro-dark overflow-hidden px-8 md:px-16"
        >
          {/* Background SVG Motif */}
          <svg
            viewBox="0 0 100 100"
            className="absolute -right-20 -top-20 w-[600px] h-[600px] opacity-[0.03] animate-[spin_60s_linear_infinite]"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="48" fill="none" stroke="#e6a727" strokeWidth="2" />
            <path d="M50 2 L50 98 M2 50 L98 50 M15 15 L85 85 M15 85 L85 15" stroke="#e6a727" strokeWidth="1" />
          </svg>

          <div className="relative z-10 max-w-2xl">
            <h3 className="text-5xl md:text-7xl font-serif text-balatro-gold mb-6 leading-tight">
              {FEATURED_OFFERING.title}
            </h3>
            <p className="text-xl text-balatro-light/80 font-light mb-4">
              {FEATURED_OFFERING.subtitle}
            </p>
            <p className="text-balatro-red font-mono text-xl tracking-widest font-bold">
              {FEATURED_OFFERING.price}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleBook(FEATURED_OFFERING.title)}
            className="relative z-10 shrink-0 px-12 py-6 bg-balatro-gold text-balatro-dark font-black tracking-[0.2em] uppercase text-lg hover:bg-balatro-light transition-colors shadow-[8px_8px_0_rgba(217,56,46,1)] hover:shadow-[12px_12px_0_rgba(217,56,46,1)]"
          >
            Book Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
