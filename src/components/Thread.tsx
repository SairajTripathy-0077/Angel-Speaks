// A gold thread down the page edge that fills as you scroll (after Aceternity Tracing Beam).
export default function Thread() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed top-0 bottom-0 left-5 z-30 hidden w-px bg-rule xl:block">
      <div className="thread-fill absolute inset-0 bg-[linear-gradient(to_bottom,transparent,var(--color-accent)_20%,var(--color-ink-2))]" />
      <span className="thread-orb absolute -left-[6px] top-0 h-[13px] w-[13px] rounded-full border border-accent bg-paper shadow-[0_0_18px_4px_var(--color-glow)]" />
    </div>
  );
}
