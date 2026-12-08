import { site, mapEmbedUrl, directionsUrl, openInMapsUrl } from "@/config/site";
import { SectionHeading, Corners } from "./ui";

export default function Visit() {
  const a = site.address;
  const rows: [string, React.ReactNode][] = [
    ["Address", <>{a.street}<br />{a.locality}, {a.region} {a.postalCode}</>],
    ["Hours", site.openingHours],
    ["Phone", <a key="p" href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a>],
  ];
  return (
    <section id="visit" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Visit us" ghost="Bhubaneswar" intro="Consultations are by appointment only. Please book before visiting." />
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div className="reveal flex flex-col">
            <dl className="space-y-6">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-display text-lg text-gold italic">{k}</dt>
                  <dd className="mt-1 text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Get directions</a>
              <a href={openInMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">Open in Google Maps</a>
            </div>
          </div>
          <div className="frame reveal relative p-3 sm:p-4">
            <Corners className="opacity-70" />
            <div className="relative aspect-[4/3] overflow-hidden">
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
