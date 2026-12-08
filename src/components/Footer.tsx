import { nav } from "@/content/en";
import { filled } from "@/config/site";
import type { SiteView } from "@/content/model";

import { Ornament, InstagramIcon, FacebookIcon, YouTubeIcon } from "./ui";

export default function Footer({ site, disclaimer }: { site: SiteView; disclaimer: string }) {
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ].filter((s) => filled(s.href));
  const links = [...nav, { label: "Book", href: "#contact" }];
  return (
    <footer className="curved-top mt-[var(--section-gap-s)] border-t border-rule bg-paper-2 pt-[calc(var(--space-3xl)+2rem)] pb-28 md:pb-[var(--space-2xl)]">
      <div className="container text-center">
        <p className="font-royal font-bold shimmer mx-auto w-fit py-[0.1em] text-[clamp(2.5rem,9vw,7rem)] leading-tight">{site.name}</p>
        <Ornament className="mt-6" />
        <nav aria-label="Footer" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((n) => (
              <li key={n.href}><a href={`/${n.href}`} className="text-muted no-underline hover:text-ink">{n.label}</a></li>
            ))}
            <li><a href="/terms" className="text-muted no-underline hover:text-ink">Terms</a></li>
            <li><a href="/privacy" className="text-muted no-underline hover:text-ink">Privacy</a></li>
            <li><a href="/disclaimer" className="text-muted no-underline hover:text-ink">Disclaimer</a></li>
          </ul>
        </nav>
        {socials.length > 0 && (
        <ul className="mt-8 flex justify-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-rule text-muted transition-colors hover:border-accent hover:text-ink-2">
                <Icon width={18} height={18} />
              </a>
            </li>
          ))}
        </ul>
        )}
        <p className="mx-auto mt-10 max-w-3xl text-sm text-muted">
          <span className="text-ink">Disclaimer:</span> {disclaimer}
        </p>
        <p className="mt-6 text-sm text-muted">© {site.name}</p>
      </div>
    </footer>
  );
}
