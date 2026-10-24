import { NAV_ITEMS } from "@/data";

export default function Footer() {
  return (
    <footer className="py-12 text-center text-balatro-light/60 font-light border-t border-white/5 bg-balatro-dark/90 relative z-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">
        <div className="text-xl font-serif font-bold text-balatro-gold tracking-widest">
          ANGEL SPEAKS
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-mono">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-balatro-gold transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="w-16 h-px bg-balatro-gold/30 my-2" />

        <p className="text-xs text-balatro-light/40">
          &copy; 2026 Angel Speaks by Chintoo Mohanty. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
