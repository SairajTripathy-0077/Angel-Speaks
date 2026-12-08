import Link from "next/link";
import { Phone, Navigation } from "lucide-react";
import { waLink, directionsUrl, filled } from "@/config/site";
import type { SiteView } from "@/content/model";

import { WhatsAppIcon } from "./ui";

// Floating WhatsApp (tablet and up) and a sticky action bar on phones.
export default function Actions({ site }: { site: SiteView }) {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs text-ink no-underline active:bg-paper-3";
  return (
    <>
      <a
        href={waLink(site.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 place-items-center rounded-full border border-accent bg-paper text-ink-2 transition-colors hover:bg-accent hover:text-accent-ink active:scale-95 md:grid"
      >
        <WhatsAppIcon width={26} height={26} />
      </a>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-rule bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {filled(site.phone) && (
          <a href={site.phoneHref} className={item}>
            <Phone size={19} strokeWidth={1.25} className="text-accent" aria-hidden="true" /> Call
          </a>
        )}
        <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={item}>
          <WhatsAppIcon width={19} height={19} className="text-accent" /> WhatsApp
        </a>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={item}>
          <Navigation size={19} strokeWidth={1.25} className="text-accent" aria-hidden="true" /> Directions
        </a>
        <Link href="/#contact" className="flex min-h-14 flex-[1.3] items-center justify-center bg-accent text-sm font-medium text-accent-ink no-underline active:bg-ink-2">
          Book now
        </Link>
      </nav>
    </>
  );
}
