import Image from "next/image";
import type { SiteView } from "@/content/model";
import { Ornament, Rise, Star } from "./ui";
import { Parallax } from "./motion";

export default function About({ site }: { site: SiteView }) {
  // years shows only once it is filled in
  const years = site.founder.yearsOfExperience.trim() ? Number(site.founder.yearsOfExperience) : NaN;
  return (
    <section id="about" aria-labelledby="about-title" className="curved relative isolate overflow-hidden bg-paper-2 py-[calc(var(--section-gap-s)+2rem)]">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="container grid items-center gap-[var(--space-3xl)] md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]">
        <Parallax distance={36} className="reveal relative mx-auto w-full max-w-[17rem] sm:max-w-xs">
          {/* the arch, drawn in gold, with curls at its feet */}
          <svg aria-hidden="true" viewBox="0 0 240 330" className="trace absolute -top-6 -left-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-accent/60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <path d="M8 318 L8 120 A112 112 0 0 1 232 120 L232 318" pathLength={1} />
            <path d="M8 318 C8 330 24 330 22 318 C21 312 14 313 15 318" pathLength={1} />
            <path d="M232 318 C232 330 216 330 218 318 C219 312 226 313 225 318" pathLength={1} />
            <path d="M96 14 C104 2 136 2 144 14" pathLength={1} />
          </svg>
          <div data-slot="founder" data-alt={`${site.founder.name}, founder of ${site.name}`} className="relative aspect-[3/4] rounded-t-full border border-accent/50">
            {site.founder.photo ? (
              <Image src={site.founder.photo} alt={`${site.founder.name}, founder of ${site.name}`} fill sizes="(min-width: 768px) 384px, 90vw" className="rounded-t-full object-cover" />
            ) : (
              // until a photo is added: the founder's initials set in the arch, drawn in gold
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-t-full bg-[radial-gradient(circle_at_50%_38%,var(--color-wine-deep),var(--color-paper-3)_45%,var(--color-paper)_100%)]">
                <Star className="h-6 w-6 text-accent" />
                <span className="font-display text-[clamp(4rem,9vw,6.5rem)] leading-none text-ink-2 italic">
                  {site.founder.name.split(" ").map((w) => w.charAt(0)).join("")}
                </span>
                <span aria-hidden="true" className="h-px w-16 bg-accent/60" />
              </span>
            )}
          </div>
        </Parallax>

        <div className="text-center md:text-left">
          <h2 id="about-title" className="max-w-none text-[clamp(2.75rem,6vw,5.5rem)] text-ink">
            <Rise text={site.founder.name} />
          </h2>
          <Ornament className="mt-5 md:justify-start" />
          <p className="reveal mx-auto mt-6 max-w-[34ch] text-lead text-ink-2 md:mx-0">
            {site.founder.bio.replace(/\.\s*$/, "")}
            {Number.isFinite(years) ? `, with ${years} years of practice.` : "."}
          </p>
          <a href="#contact" className="btn btn-line reveal mt-8 no-underline">
            Book a consultation with {site.founder.name.split(" ")[0]}
          </a>
        </div>
      </div>
    </section>
  );
}
