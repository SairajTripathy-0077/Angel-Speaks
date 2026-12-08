"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Feather, BookOpen, Briefcase, House, HeartHandshake, Hash, Flower2, AudioWaveform, Plus } from "lucide-react";
import { services, consultation, type Service } from "@/content/en";
import { site, formatINR } from "@/config/site";
import { SectionHeading, Corners } from "./ui";

// Lets "Book" preselect the service in the booking form.
export function selectService(name: string) {
  window.dispatchEvent(new CustomEvent("select-service", { detail: name }));
}

function book(name: string) {
  selectService(name);
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  document.getElementById("f-name")?.focus({ preventScroll: true });
}

const icons: Record<string, typeof Feather> = {
  "angelic-name": Feather,
  "lal-kitab": BookOpen,
  "business-rituals": Briefcase,
  "vastu-kua": House,
  "relationship-harmony": HeartHandshake,
  numerology: Hash,
  "kundalini-chakra": Flower2,
  "quantum-frequency": AudioWaveform,
};
const priceLabel = (s: Service) => (s.price ? formatINR(s.price) : "Fee on request");
const ease = [0.22, 1, 0.36, 1] as const;

function Seal({ s, size = "lg" }: { s: Service; size?: "lg" | "sm" }) {
  const Icon = icons[s.id] ?? Feather;
  const big = size === "lg";
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full border border-gold/60 text-gold ${big ? "h-36 w-36" : "h-12 w-12"}`}>
      {big && <span aria-hidden="true" className="spin-slow absolute -inset-3 rounded-full border border-dashed border-gold/30" />}
      <Icon size={big ? 52 : 20} strokeWidth={big ? 0.9 : 1.2} aria-hidden="true" />
    </span>
  );
}

function Detail({ s }: { s: Service }) {
  return (
    <>
      <p className="leading-relaxed text-smoke">{s.details}</p>
      {s.wellness && <p className="mt-3 text-sm text-smoke">Not a substitute for medical advice.</p>}
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <span className="font-display text-3xl text-gold-soft">{priceLabel(s)}</span>
        <button type="button" onClick={() => book(s.name)} className="btn btn-gold">
          Book this service
        </button>
      </div>
    </>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null); // mobile accordion
  const s = services[active];

  return (
    <section id="services" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Services" ghost="Guidance" intro="Every service begins with a personal consultation in Bhubaneswar or online." />

        {/* consultation feature */}
        <div className="frame reveal relative mx-auto mb-20 grid max-w-4xl gap-8 bg-noir-2 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
          <Corners />
          <div>
            <h3 className="font-display text-3xl text-ivory sm:text-4xl">Personal consultation</h3>
            <p className="mt-3 max-w-md leading-relaxed text-smoke">{consultation.body}</p>
            <ul className="mt-5 grid gap-2 text-ivory sm:grid-cols-2">
              {["In person or online", "Remedial measures included", "No charge to browse", "Unhurried, private session"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={1.5} className="text-gold" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-smoke">{consultation.note}</p>
          </div>
          <div className="text-center md:border-l md:border-line md:pl-10">
            <p className="font-display text-7xl text-gold-soft">{formatINR(site.consultationFee)}</p>
            <p className="mt-1 mb-6 text-smoke">per consultation</p>
            <button type="button" onClick={() => book("Personal Consultation")} className="btn btn-gold w-full">
              Book consultation
            </button>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr]">
          {/* list */}
          <ul className="reveal border-t border-line">
            {services.map((sv, i) => {
              const on = i === active;
              return (
                <li key={sv.id} className="border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      setOpen(open === i ? null : i);
                    }}
                    aria-expanded={open === i}
                    className="group relative flex w-full items-center gap-5 py-5 text-left"
                  >
                    {on && <motion.span layoutId="svc-bar" className="absolute top-0 -left-5 hidden h-full w-0.5 bg-gold lg:block" transition={{ duration: 0.4, ease }} />}
                    <Seal s={sv} size="sm" />
                    <span className="flex-1">
                      <span className={`block font-display text-xl transition-all duration-300 sm:text-2xl ${on ? "text-gold-soft lg:translate-x-2" : "text-ivory"}`}>{sv.name}</span>
                      <span className="mt-0.5 block text-sm text-smoke">{sv.summary}</span>
                    </span>
                    <span className={`hidden text-right font-display text-lg sm:block ${sv.price ? "text-gold-soft" : "text-smoke"}`}>{priceLabel(sv)}</span>
                    <Plus aria-hidden="true" size={20} strokeWidth={1.25} className={`shrink-0 text-gold transition-transform duration-300 lg:hidden ${open === i ? "rotate-45" : ""}`} />
                  </button>
                  {/* mobile: expand in place */}
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-6 pl-17">
                          {sv.tagline && <p className="mb-2 font-display text-lg text-gold italic">{sv.tagline}</p>}
                          <Detail s={sv} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* desktop: sticky detail panel */}
          <div className="hidden lg:block">
            <div className="frame sticky top-28 overflow-hidden bg-noir-2 p-10">
              <Corners />
              <div aria-hidden="true" className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-wine-deep/50 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease }}
                  className="relative"
                  aria-live="polite"
                >
                  <motion.div initial={{ scale: 0.7, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.7, ease }}>
                    <Seal s={s} />
                  </motion.div>
                  <h3 className="mt-8 font-display text-4xl leading-tight text-ivory">{s.name}</h3>
                  {s.tagline && <p className="mt-2 font-display text-xl text-gold italic">{s.tagline}</p>}
                  <div className="mt-5">
                    <Detail s={s} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
