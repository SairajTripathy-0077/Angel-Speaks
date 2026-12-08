import { services } from "@/content/en";

// Slow band of service names; duplicated once so the loop is seamless.
export default function Marquee() {
  const names = services.map((s) => s.name);
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-6">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {names.map((n) => (
              <span key={n} className="flex items-center font-display text-2xl whitespace-nowrap text-ivory/80 italic sm:text-3xl">
                <span className="px-8">{n}</span>
                <span className="text-sm text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
