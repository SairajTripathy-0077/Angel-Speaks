import type { CSSProperties } from "react";
import { waLink, formatINR } from "@/config/site";
import type { SiteContent, SiteView } from "@/content/model";

import { Ornament, WhatsAppIcon } from "./ui";
import Flow from "./Flow";
import Sparkles from "./Sparkles";
import Celestial from "./Celestial";

export default function Hero({ site, hero }: { site: SiteView; hero: SiteContent["hero"] }) {
  const words = site.name.split(" ");
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24 md:pt-32">
      {/* night sky: wine glow, a falling cone of light, the wheel, the ribbons, the motes */}
      <div aria-hidden="true" className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_50%_35%,var(--color-wine-deep)_0%,var(--color-paper-3)_34%,var(--color-paper)_76%)]" />
      <div aria-hidden="true" className="lamp absolute inset-x-0 top-0 -z-20 h-[75%]" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-20 -translate-x-1/2 -translate-y-1/2">
        <Celestial className="spin-scroll h-[min(120vw,920px)] w-[min(120vw,920px)] opacity-25" />
      </div>
      <Flow className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70" />
      <Sparkles className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="hero-out container relative text-center">
        <div aria-hidden="true" className="halo absolute top-[18%] left-1/2 -z-10 h-[50%] w-[min(90%,52rem)] -translate-x-1/2" />
        <h1 aria-label={site.name} className="blur-in mx-auto flex max-w-none flex-wrap justify-center gap-x-[0.32em] font-royal text-[clamp(3rem,12vw,7.25rem)] leading-[1.02] font-black tracking-normal" style={{ "--rise-delay": "150ms", "--rise-step": "260ms" } as CSSProperties}>
          {words.map((w, i) => (
            <span key={w} className="l shimmer px-[0.06em] py-[0.12em]" style={{ "--i": i } as CSSProperties}>
              {w}
            </span>
          ))}
        </h1>

        <Ornament trigger="load" className="mt-4" />

        <p className="reveal mt-4 text-muted" style={{ "--delay": "650ms" } as CSSProperties}>
          {hero.subline}
        </p>

        <p className="reveal mx-auto mt-6 max-w-xl font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-snug text-ink-2 italic" style={{ "--delay": "800ms" } as CSSProperties}>
          {hero.title}
        </p>

        <div className="reveal mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={{ "--delay": "1000ms" } as CSSProperties}>
          <a href="#contact" className="btn btn-gold beam relative no-underline">
            Book a consultation, {formatINR(site.consultationFee)}
          </a>
          <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-line no-underline">
            <WhatsAppIcon width={18} height={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
