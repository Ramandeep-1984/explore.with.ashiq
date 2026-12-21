"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GALLERY, GALLERY_FILTERS, type GalleryTag } from "@/data/content";
import { PHOTOGRAPHS } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartImage } from "@/components/ui/SmartImage";

const TAG_LABEL: Record<GalleryTag, string> = {
  winter: "Winter Adventures",
  snowboarding: "Snowboarding",
  mountain: "Mountain Views",
  photography: "Photography",
};

export function Gallery() {
  const [filter, setFilter] = useState<"all" | GalleryTag>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const items = useMemo(
    () =>
      filter === "all"
        ? GALLERY
        : GALLERY.filter((item) => item.tags.includes(filter)),
    [filter],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + dir + items.length) % items.length,
      ),
    [items.length],
  );

  // Keyboard support for the lightbox.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const active = openIndex !== null ? items[openIndex] : null;
  const activePhoto = active ? PHOTOGRAPHS[active.id] : null;

  return (
    <section id="gallery" className="relative bg-ice/25 py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="05"
            eyebrow="The Portfolio"
            title={
              <>
                Moments from the <span className="italic">Mountains</span>
              </>
            }
          />

          <Reveal delay={0.1}>
            <ul
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter photographs"
            >
              {GALLERY_FILTERS.map((option) => {
                const isActive = filter === option.id;
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setFilter(option.id);
                        setOpenIndex(null);
                      }}
                      aria-pressed={isActive}
                      className={`label border px-4 py-2.5 text-[10px] transition-all duration-300 ${
                        isActive
                          ? "border-alpine bg-alpine text-snow"
                          : "border-alpine/20 text-slate hover:border-alpine hover:text-alpine"
                      }`}
                    >
                      {option.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 md:gap-6">
          {items.map((item, i) => {
            const photo = PHOTOGRAPHS[item.id];
            return (
              <Reveal
                key={item.id}
                delay={Math.min(i * 0.06, 0.3)}
                className="mb-5 break-inside-avoid md:mb-6"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative block w-full overflow-hidden text-left"
                  aria-label={`Open photograph: ${photo.caption}`}
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full ${item.aspect}`}
                    imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-alpine/85 via-alpine/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span className="label absolute left-4 top-4 text-[9.5px] text-snow opacity-0 transition-opacity duration-500 group-hover:opacity-90">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-snow/40 text-snow opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 block translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="label block text-[9px] text-ice">
                      {item.tags.map((tag) => TAG_LABEL[tag]).join(" · ")}
                    </span>
                    <span className="mt-1.5 block font-display text-base leading-snug text-snow md:text-lg">
                      {photo.caption}
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {items.length === 0 ? (
          <p className="label mt-10 text-[11px] text-slate">
            No photographs in this category yet.
          </p>
        ) : null}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && activePhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[100] flex flex-col bg-alpine/97 backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-snow/10 px-4 py-4 md:px-8">
              <span className="label text-[10px] text-snow/70 tabular-nums">
                {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Close photograph"
                className="flex h-11 w-11 items-center justify-center border border-snow/30 text-snow transition-all hover:bg-snow hover:text-alpine"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-6 md:px-16"
              onTouchStart={(event) => {
                touchX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (touchX.current === null) return;
                const delta =
                  (event.changedTouches[0]?.clientX ?? touchX.current) -
                  touchX.current;
                if (Math.abs(delta) > 55) step(delta < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <motion.figure
                key={active.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex max-h-full flex-col items-center"
              >
                <SmartImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  priority
                  fit="contain"
                  className="h-[52vh] max-w-[86vw] md:h-[66vh]"
                />
                <figcaption className="mt-5 max-w-[80vw] text-center">
                  <span className="label block text-[9.5px] text-ice">
                    {active.tags.map((tag) => TAG_LABEL[tag]).join(" · ")}
                  </span>
                  <span className="mt-2 block font-display text-lg text-snow md:text-xl">
                    {activePhoto.caption}
                  </span>
                  <span className="label mt-2 block text-[9px] text-snow/70">
                    {activePhoto.credit}
                  </span>
                </figcaption>
              </motion.figure>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photograph"
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-snow/30 text-snow transition-all hover:bg-snow hover:text-alpine md:left-6"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photograph"
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-snow/30 text-snow transition-all hover:bg-snow hover:text-alpine md:right-6"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="border-t border-snow/10 px-4 py-4 text-center md:px-8">
              <span className="label text-[9.5px] text-snow/70">
                Use ← → keys, swipe on touch, or Esc to close
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
