"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { WHATSAPP_URL } from "@/data/brand";
import { PHOTOGRAPHS } from "@/data/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-alpine"
    >
      {/* Plate */}
      <motion.div
        style={reduce ? undefined : { y: imageY }}
        className="absolute inset-0"
      >
        <SmartImage
          priority
          src={PHOTOGRAPHS.ridingIntoSun.src}
          alt={PHOTOGRAPHS.ridingIntoSun.alt}
          className="h-full w-full"
          imgClassName="object-[50%_38%] scale-105"
        />
      </motion.div>

      {/* Scrims */}
      <div className="absolute inset-0 bg-gradient-to-t from-alpine via-alpine/55 to-alpine/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-alpine/85 via-alpine/25 to-transparent" />
      <div className="grain absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-28 pt-32 md:px-10 md:pb-32 xl:px-16">
        <motion.div {...rise(0.1)} className="flex items-center gap-4">
          <span className="h-px w-10 bg-ice/70 md:w-16" aria-hidden="true" />
          <span className="label text-[10px] text-ice md:text-[11px]">
            Gulmarg · Kashmir, India
          </span>
        </motion.div>

        <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.5rem,7.6vw,6rem)] font-bold leading-[1.02] tracking-[-0.02em] text-snow">
          <motion.span {...rise(0.22)} className="block">
            Discover Gulmarg.
          </motion.span>
          <motion.span {...rise(0.36)} className="block">
            Experience the{" "}
            <span className="italic text-ice">Extraordinary</span>.
          </motion.span>
        </h1>

        <motion.p
          {...rise(0.5)}
          className="mt-6 max-w-xl text-base leading-relaxed text-snow/85 md:text-lg"
        >
          Explore the mountains, embrace the adventures and capture memories
          with Ashiq.
        </motion.p>

        <motion.div
          {...rise(0.64)}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#experiences"
            className="label group inline-flex items-center justify-center gap-3 bg-snow px-7 py-4 text-[11px] text-alpine transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
          >
            Explore Experiences
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="label group inline-flex items-center justify-center gap-3 border border-snow/40 px-7 py-4 text-[11px] text-snow transition-all duration-300 hover:-translate-y-0.5 hover:border-snow hover:bg-snow/10"
          >
            <WhatsAppIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
            Connect on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="label text-[9px] text-snow/60">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-snow/25">
          <motion.span
            className="absolute left-0 top-0 block h-4 w-px bg-ice"
            animate={reduce ? undefined : { y: [-16, 48] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>

      {/* Plate credit */}
      <span className="label absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 rotate-180 text-[9px] text-snow/70 [writing-mode:vertical-rl] lg:block">
        Photograph by Ashiq
      </span>
    </section>
  );
}
