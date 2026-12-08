import { Fragment, type CSSProperties, type ReactNode, type SVGProps } from "react";

const STAR = "M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z";

export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={STAR} />
    </svg>
  );
}

// Text that rises out of a mask word by word (or letter by letter) when revealed.
// Server-rendered and visible without script; the hidden state needs html.js.
export function Rise({ text, by = "word", delay = 0, step, className = "" }: { text: string; by?: "word" | "letter"; delay?: number; step?: number; className?: string }) {
  const parts = by === "word" ? text.split(" ") : [...text];
  return (
    <span className={`rise ${className}`} style={{ "--rise-delay": `${delay}ms`, ...(step ? { "--rise-step": `${step}ms` } : {}) } as CSSProperties}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {parts.map((p, i) => (
          <Fragment key={i}>
            <span className="w">
              <span style={{ "--i": i } as CSSProperties}>{p === " " ? " " : p}</span>
            </span>
            {by === "word" && i < parts.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

// Left half of the curvy flourish; mirrored for the right.
const FLOURISH_HALF = [
  "M104 16 C90 16 74 25 54 19 C40 15 26 16 4 16",
  "M90 17.5 C86 8 74 5 69.5 11 C66 16 71.5 20 75 16.5 C77 14 74.5 11.5 72.5 13",
  "M58 20.5 C56 27 48 29 44.5 24.5",
  "M36 15.5 C33 10 26 9 23 12.5",
];

// Gold curvy flourish around a star. "view" traces in when scrolled to; "load" draws at once.
export function Ornament({ className = "", trigger = "view" }: { className?: string; trigger?: "view" | "load" }) {
  return (
    <div aria-hidden="true" className={`flex justify-center text-accent ${className}`}>
      <svg viewBox="0 0 232 32" className={`h-7 w-56 sm:h-8 sm:w-64 ${trigger === "load" ? "draw" : "trace"}`} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        {[1, -1].map((side) => (
          <g key={side} transform={side === 1 ? undefined : "translate(232 0) scale(-1 1)"}>
            {FLOURISH_HALF.map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </g>
        ))}
        <g transform="translate(108 8) scale(0.667)">
          <path d={STAR} fill="currentColor" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

// Curly filigree for the corners of a `relative` box.
const FILIGREE = [
  "M1 70 C1 38 16 14 50 3",
  "M50 3 C61 -1 69 6 63.5 12 C60 15.5 54.5 12.5 57.5 9",
  "M1 70 C-1 82 8 87 12 80.5 C14.5 76.5 10 73.5 7.5 76.5",
  "M10 52 C14 34 26 22 42 16",
  "M26 30 C22 24 26 18 31 20",
];
export function Corners({ className = "" }: { className?: string }) {
  const pos = ["top-2 left-2", "top-2 right-2 -scale-x-100", "bottom-2 left-2 -scale-y-100", "bottom-2 right-2 -scale-100"];
  return (
    <>
      {pos.map((p) => (
        <svg
          key={p}
          aria-hidden="true"
          viewBox="-4 -4 76 96"
          className={`pointer-events-none absolute h-14 w-11 text-accent/70 sm:h-20 sm:w-16 ${p} ${className}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        >
          {FILIGREE.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      ))}
    </>
  );
}

// Letters float up and settle as the heading scrolls into view (React Bits ScrollFloat, in CSS).
export function Float({ text, className = "" }: { text: string; className?: string }) {
  let n = 0;
  return (
    <span className={`float ${className}`}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, wi, all) => (
          <Fragment key={wi}>
            <span className="word">
              {[...w].map((ch, ci) => (
                <span key={ci} className="l" style={{ "--i": n++ } as CSSProperties}>{ch}</span>
              ))}
            </span>
            {wi < all.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

export function SectionHeading({ title, intro, id, align = "center" }: { title: string; intro?: ReactNode; id?: string; align?: "center" | "start" }) {
  const c = align === "center";
  return (
    <div className={`mb-10 md:mb-12 ${c ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      <h2 id={id} className={`text-ink ${c ? "mx-auto" : ""}`}>
        <Float text={title} />
      </h2>
      <Ornament className={`mt-5 ${c ? "" : "justify-start"}`} />
      {intro && <p className={`reveal mt-5 text-lead text-muted ${c ? "mx-auto" : ""}`}>{intro}</p>}
    </div>
  );
}

const brand = (d: string) =>
  function BrandIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width={20} height={20} {...props}>
        <path d={d} />
      </svg>
    );
  };

export const WhatsAppIcon = brand(
  "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44Zm8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.33 11.33 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04Z",
);
export const InstagramIcon = brand(
  "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
);
export const FacebookIcon = brand(
  "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z",
);
export const YouTubeIcon = brand(
  "M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z",
);
