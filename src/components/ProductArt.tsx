// Gold line-art product illustrations (stand-ins until real photos arrive).
const STAR = "M0 -9c.5 4.8 4.2 8.5 9 9-4.8.5-8.5 4.2-9 9-.5-4.8-4.2-8.5-9-9 4.8-.5 8.5-4.2 9-9Z";

export default function ProductArt({ kind }: { kind: "deck" | "tee" | "perfume" }) {
  return (
    <svg viewBox="0 0 160 160" className="h-full w-full text-accent" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "deck" && (
        <>
          <rect x="52" y="34" width="62" height="92" rx="6" transform="rotate(10 83 80)" strokeOpacity="0.4" />
          <rect x="48" y="34" width="62" height="92" rx="6" transform="rotate(4 79 80)" strokeOpacity="0.65" />
          <rect x="46" y="34" width="62" height="92" rx="6" fill="var(--color-paper)" />
          <rect x="52" y="40" width="50" height="80" rx="3" strokeOpacity="0.5" />
          <path d="M62 54 C70 46 84 46 92 54 M62 106 C70 114 84 114 92 106" strokeOpacity="0.7" />
          <g transform="translate(77 80)"><path d={STAR} fill="currentColor" stroke="none" /></g>
          <circle cx="77" cy="80" r="16" strokeOpacity="0.6" />
        </>
      )}
      {kind === "tee" && (
        <>
          <path d="M58 32 C64 40 96 40 102 32 L130 46 L120 70 L108 64 L108 128 L52 128 L52 64 L40 70 L30 46 Z" fill="var(--color-paper)" />
          <path d="M66 34 C70 44 90 44 94 34" strokeOpacity="0.6" />
          <path d="M66 96 C72 88 88 88 94 96 C88 104 72 104 66 96" strokeOpacity="0.55" />
          <g transform="translate(80 78) scale(0.8)"><path d={STAR} fill="currentColor" stroke="none" /></g>
        </>
      )}
      {kind === "perfume" && (
        <>
          <rect x="68" y="26" width="24" height="16" rx="3" />
          <path d="M72 42 L72 52 M88 42 L88 52" />
          <path d="M56 58 C56 52 62 50 80 50 C98 50 104 52 104 58 L108 120 C108 130 100 134 80 134 C60 134 52 130 52 120 Z" fill="var(--color-paper)" />
          <path d="M64 84 C70 76 90 76 96 84 C96 98 64 98 64 84 Z" strokeOpacity="0.6" />
          <path d="M60 112 C72 118 88 118 100 112" strokeOpacity="0.4" />
          <g transform="translate(80 86) scale(0.7)"><path d={STAR} fill="currentColor" stroke="none" /></g>
        </>
      )}
    </svg>
  );
}
