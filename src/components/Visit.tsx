import { mapEmbedUrl, directionsUrl, openInMapsUrl, filled } from "@/config/site";
import type { SiteView } from "@/content/model";

import { SectionHeading } from "./ui";

export default function Visit({ site, intro }: { site: SiteView; intro: string }) {
  const a = site.address;
  const rows: [string, React.ReactNode][] = [
    ["Address", <>{filled(a.street) && <>{a.street}<br /></>}{a.locality}, {a.region}{filled(a.postalCode) && ` ${a.postalCode}`}</>],
    ["Hours", site.openingHours],
  ];
  if (filled(site.phone)) rows.push(["Phone", <a key="p" href={site.phoneHref} className="hover:text-ink-2">{site.phone}</a>]);
  return (
    <section id="visit" aria-labelledby="visit-title" className="py-[var(--section-gap-s)]">
      <div className="container">
        <SectionHeading id="visit-title" title="Visit" intro={intro} />
        <div className="grid gap-[var(--space-2xl)] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div className="reveal flex flex-col">
            <dl className="space-y-6">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-display text-lg text-accent italic">{k}</dt>
                  <dd className="mt-1 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold no-underline">Get directions</a>
              <a href={openInMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line no-underline">Open in Google Maps</a>
            </div>
          </div>
          <div className="frame arch reveal relative p-3 sm:p-4">
            <div className="arch relative aspect-[4/3] overflow-hidden">
              <iframe
                src={mapEmbedUrl}
                title="Map showing the Angel Speaks location in Bhubaneswar"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_sepia(0.25)_contrast(0.9)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
