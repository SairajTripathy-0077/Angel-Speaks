import { site, waLink, formatINR } from "@/config/site";
import { Corners, WhatsAppIcon } from "./ui";

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="px-5 py-20">
      <div className="frame reveal relative mx-auto max-w-5xl overflow-hidden bg-[radial-gradient(ellipse_at_center,var(--color-wine)_0%,var(--color-noir-2)_70%)] px-6 py-16 text-center sm:px-12">
        <Corners />
        <div aria-hidden="true" className="bg-waves absolute inset-0 opacity-70" />
        <div className="relative">
          <h2 id="cta-title" className="font-display text-4xl text-ivory sm:text-5xl">Ready to begin?</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-smoke">
            Book a personal consultation for {formatINR(site.consultationFee)}, in Bhubaneswar or online. We&apos;ll confirm your time on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#contact" className="btn btn-gold">Book a consultation</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <WhatsAppIcon width={18} height={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
