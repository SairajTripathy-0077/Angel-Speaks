import Image from "next/image";
import { about } from "@/content/en";
import { site } from "@/config/site";
import { Ornament } from "./ui";
import { ScrollWords, Parallax, SplitText } from "./motion";

const fill = (t: string) => t.replaceAll("{founder}", site.founder.name).replaceAll("{years}", site.founder.yearsOfExperience);

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden py-24 md:py-32">
      {/* the opening line, lit word by word as you read */}
      <div className="mx-auto mb-20 max-w-5xl px-5 text-center">
        <p className="reveal mb-6 font-display text-lg text-gold italic">Our story</p>
        <ScrollWords text={fill(about.paragraphs[0])} className="font-display text-3xl leading-snug text-ivory sm:text-5xl sm:leading-[1.15]" />
      </div>
      <div className="mx-auto grid max-w-5xl items-center gap-14 px-5 md:grid-cols-[0.8fr_1fr]">
        {/* arched portrait frame */}
        <Parallax distance={40} className="reveal relative mx-auto w-full max-w-xs">
          {/* outer arch in gold line with curls at its feet */}
          <svg aria-hidden="true" viewBox="0 0 240 330" className="trace absolute -inset-x-6 -top-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-gold/60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <path d="M8 318 L8 120 A112 112 0 0 1 232 120 L232 318" pathLength={1} />
            <path d="M8 318 C8 330 24 330 22 318 C21 312 14 313 15 318" pathLength={1} />
            <path d="M232 318 C232 330 216 330 218 318 C219 312 226 313 225 318" pathLength={1} />
            <path d="M96 14 C104 2 136 2 144 14" pathLength={1} />
          </svg>
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/50 bg-gradient-to-b from-wine to-noir-2 p-2">
            <div className="relative h-full overflow-hidden rounded-t-full">
              {site.founder.photo ? (
                <Image src={site.founder.photo} alt={`${site.founder.name}, founder of ${site.name}`} fill sizes="320px" className="object-cover" />
              ) : (
                <div className="grid h-full place-items-center bg-wine/60 text-center">
                  <span className="font-display text-7xl text-gold/70">{site.founder.name.charAt(0)}</span>
                </div>
              )}
            </div>
          </div>
        </Parallax>
        <div>
          <h2 className="font-display text-4xl text-ivory sm:text-5xl">
            <SplitText text={about.heading} />
          </h2>
          <Ornament className="mt-5 justify-start" />
          <div className="reveal mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-smoke">
            {about.paragraphs.slice(1).map((p) => (
              <p key={p}>{fill(p)}</p>
            ))}
          </div>
          <p className="reveal mt-8 border-l border-gold pl-5 font-display text-2xl leading-snug text-gold-soft italic">&ldquo;The angels speak softly. My work is to help you hear them.&rdquo;</p>
          <p className="mt-2 text-smoke">{site.founder.name}, founder</p>
        </div>
      </div>
    </section>
  );
}
