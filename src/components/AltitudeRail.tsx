"use client";

import { motion, useScroll } from "framer-motion";
import { DARK_SECTIONS, NAV } from "@/data/brand";
import { useActiveSection } from "@/hooks/useActiveSection";

const IDS = NAV.map((item) => item.id);

/**
 * Fixed left-hand "altitude rail": a hairline with a scroll-progress
 * fill and the numbered section index — the page read as a charted route.
 */
export function AltitudeRail() {
  const active = useActiveSection(IDS);
  const { scrollYProgress } = useScroll();
  const dark = (DARK_SECTIONS as readonly string[]).includes(active);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 transition-colors duration-700 xl:flex ${
        dark ? "text-snow" : "text-alpine"
      }`}
      aria-hidden="true"
    >
      <span className="absolute left-0 top-0 h-full w-px bg-current opacity-25" />
      <motion.span
        style={{ scaleY: scrollYProgress }}
        className="absolute left-0 top-0 h-full w-px origin-top bg-glacier"
      />

      {NAV.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            onClick={() => goTo(item.id)}
            className="pointer-events-auto group relative flex items-center pl-3.5"
          >
            <span
              className={`label text-[10px] transition-opacity duration-300 ${
                isActive ? "opacity-100" : "opacity-40 group-hover:opacity-75"
              }`}
            >
              {item.index}
            </span>
            <span
              className={`absolute left-3.5 h-px w-2.5 bg-current transition-all duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
            <span className="label pointer-events-none absolute left-9 hidden whitespace-nowrap text-[10px] opacity-0 transition-opacity duration-300 group-hover:opacity-80 2xl:block">
              {item.label}
            </span>
          </button>
        );
      })}

      <span className="label mt-1 pl-1 text-[9px] [writing-mode:vertical-rl] rotate-180 opacity-60">
        Gulmarg · Kashmir
      </span>
    </div>
  );
}
