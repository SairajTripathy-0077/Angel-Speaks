"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { Feather, BookOpen, Briefcase, House, HeartHandshake, Hash, Flower2, AudioWaveform, Plus } from "lucide-react";
import { services, type Service } from "@/content/en";
import { site, formatINR } from "@/config/site";
import { SectionHeading } from "./ui";
import Celestial from "./Celestial";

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

const groups = [
  { value: "personal", label: "Personal", ids: ["angelic-name", "relationship-harmony", "numerology", "lal-kitab"] },
  { value: "home", label: "Home & business", ids: ["vastu-kua", "business-rituals"] },
  { value: "wellness", label: "Wellness", ids: ["kundalini-chakra", "quantum-frequency"] },
];

const priceLabel = (s: Service) => (s.price ? formatINR(s.price) : "Fee shared when you book");

function Row({ s, open, onToggle }: { s: Service; open: boolean; onToggle: () => void }) {
  const Icon = icons[s.id] ?? Feather;
  const panel = `svc-${s.id}`;
  return (
    <li className="rounded-[var(--radius-card)] border border-transparent transition-colors duration-300 hover:border-rule hover:bg-paper-2 has-[[aria-expanded=true]]:border-rule has-[[aria-expanded=true]]:bg-paper-2">
      <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panel} className="group flex w-full items-center gap-5 rounded-[var(--radius-card)] px-4 py-4 text-left">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${open ? "border-accent bg-accent text-accent-ink" : "border-rule text-accent group-hover:border-accent"}`}>
          <Icon size={20} strokeWidth={1.2} aria-hidden="true" />
        </span>
        <span className="flex-1 font-display text-title text-ink transition-colors group-hover:text-ink-2">{s.name}</span>
        {s.price && <span className="num hidden font-display text-title text-ink-2 sm:block">{priceLabel(s)}</span>}
        <Plus aria-hidden="true" size={20} strokeWidth={1.25} className={`shrink-0 text-accent transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
      </button>
      <div id={panel} hidden={!open} className="fade-in px-4 pb-6 sm:pl-21">
        {s.tagline && <p className="font-display text-lg text-accent italic">{s.tagline}</p>}
        <p className="mt-1 text-muted">{s.summary}</p>
        {s.wellness && <p className="mt-2 text-sm text-muted">Not a substitute for medical advice.</p>}
        <div className="mt-4 flex items-center gap-5">
          <span className={`num ${s.price ? "font-display text-xl text-ink-2 sm:hidden" : "text-sm text-muted"}`}>{priceLabel(s)}</span>
          <button type="button" onClick={() => book(s.name)} className="btn btn-line min-h-11">
            Book this
          </button>
        </div>
      </div>
    </li>
  );
}

export default function Services() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="services" className="py-[var(--section-gap-s)]">
      <div className="container">
        <SectionHeading title="Services" />
        <div className="grid gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* the offer: one fee, set large */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="frame beam reveal relative isolate overflow-hidden bg-[radial-gradient(circle_at_50%_0%,var(--color-paper-3),var(--color-paper-2)_70%)] px-8 py-12 text-center sm:px-12">
              <Celestial className="spin-scroll pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 opacity-20" />
              <p className="text-muted">One consultation</p>
              <p className="num mt-2 font-display text-[clamp(4rem,9vw,7.5rem)] leading-none text-ink-2">{formatINR(site.consultationFee)}</p>
              <p className="mx-auto mt-4 max-w-[26ch] text-lead text-ink">Remedies included. In person or online.</p>
              <button type="button" onClick={() => book("Personal Consultation")} className="btn btn-gold mt-8 w-full">
                Book consultation
              </button>
              <p className="mt-4 text-sm text-muted">Not a substitute for medical advice.</p>
            </div>
          </div>

          {/* the menu, by kind of guidance */}
          <Tabs.Root defaultValue="personal" className="reveal" onValueChange={() => setOpen(null)}>
            <Tabs.List aria-label="Kinds of guidance" className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0">
              {groups.map((g) => (
                <Tabs.Trigger
                  key={g.value}
                  value={g.value}
                  className="min-h-11 shrink-0 rounded-[var(--radius-pill)] border border-rule px-5 text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-focus data-[state=active]:border-accent data-[state=active]:bg-accent data-[state=active]:text-accent-ink"
                >
                  {g.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {groups.map((g) => (
              <Tabs.Content key={g.value} value={g.value} className="fade-in mt-6 focus-visible:outline-2 focus-visible:outline-focus">
                <ul className="space-y-2">
                  {g.ids.map((id) => {
                    const s = services.find((x) => x.id === id)!;
                    return <Row key={id} s={s} open={open === id} onToggle={() => setOpen(open === id ? null : id)} />;
                  })}
                </ul>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </div>
    </section>
  );
}
