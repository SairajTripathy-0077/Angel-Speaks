import Link from "next/link";
import { Phone, Navigation } from "lucide-react";
import { site, waLink, directionsUrl } from "@/config/site";
import { WhatsAppIcon } from "./ui";

// Floating WhatsApp (tablet/desktop) + sticky action bar (mobile).
export default function Actions() {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs text-ivory";
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 place-items-center rounded-full border border-gold bg-noir text-gold-soft shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition hover:bg-gold hover:text-noir md:grid"
      >
        <WhatsAppIcon width={26} height={26} />
      </a>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-noir/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <a href={site.phoneHref} className={item}>
          <Phone size={19} strokeWidth={1.25} className="text-gold" aria-hidden="true" /> Call
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className={item}>
          <WhatsAppIcon width={19} height={19} className="text-gold" /> WhatsApp
        </a>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={item}>
          <Navigation size={19} strokeWidth={1.25} className="text-gold" aria-hidden="true" /> Directions
        </a>
        <Link href="/#contact" className="flex min-h-14 flex-[1.3] items-center justify-center bg-gold text-sm font-medium text-noir">
          Book now
        </Link>
      </nav>
    </>
  );
}
