"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// One observer for every `.reveal` element: adds `.in` when it scrolls into view.
export default function RevealObserver() {
  const path = usePathname(); // re-scan after client-side navigation
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal, .rise, .trace, .blur-in").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
