// A celestial wheel in gold line: rings, a twelve-point star and the hours,
// turned by the page's scroll (see .spin-scroll).
const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
const star12 = Array.from({ length: 24 }, (_, i) => {
  const a = (i * Math.PI) / 12 - Math.PI / 2;
  const r = i % 2 ? 118 : 190;
  return `${(200 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

export default function Celestial({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={`text-accent ${className}`} fill="none" stroke="currentColor" strokeWidth="0.6">
      <circle cx="200" cy="200" r="198" strokeOpacity="0.5" />
      <circle cx="200" cy="200" r="186" strokeOpacity="0.35" />
      {ticks.map((t) => (
        <line key={t} x1="200" y1="4" x2="200" y2={t % 30 ? 10 : 16} transform={`rotate(${t} 200 200)`} strokeOpacity="0.6" />
      ))}
      <polygon points={star12} strokeOpacity="0.45" />
      <circle cx="200" cy="200" r="118" strokeOpacity="0.4" />
      <circle cx="200" cy="200" r="70" strokeOpacity="0.3" strokeDasharray="2 6" />
      {[0, 60, 120, 180, 240, 300].map((t) => (
        <circle key={t} cx="200" cy="82" r="5" transform={`rotate(${t} 200 200)`} strokeOpacity="0.6" />
      ))}
    </svg>
  );
}
