import { nav, disclaimerText } from "@/content/en";
import { site } from "@/config/site";
import { Ornament, InstagramIcon, FacebookIcon, YouTubeIcon } from "./ui";

export default function Footer() {
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ];
  return (
    <footer className="border-t border-line bg-noir-2 pt-16 pb-28 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="font-display text-3xl tracking-[0.18em] text-gold-soft">ANGEL SPEAKS</p>
        <p className="mt-2 font-display text-lg text-smoke italic">{site.tagline}</p>
        <Ornament className="mt-6" />
        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {nav.map((n) => (
              <li key={n.href}><a href={`/${n.href}`} className="text-smoke hover:text-gold-soft">{n.label}</a></li>
            ))}
            <li><a href="/terms" className="text-smoke hover:text-gold-soft">Terms</a></li>
            <li><a href="/privacy" className="text-smoke hover:text-gold-soft">Privacy</a></li>
            <li><a href="/disclaimer" className="text-smoke hover:text-gold-soft">Disclaimer</a></li>
          </ul>
        </nav>
        <ul className="mt-8 flex justify-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-line text-smoke transition hover:border-gold hover:text-gold-soft">
                <Icon width={18} height={18} />
              </a>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-3xl text-sm leading-relaxed text-smoke">
          <span className="text-ivory">Disclaimer:</span> {disclaimerText}
        </p>
        <p className="mt-6 text-sm text-smoke">© {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
