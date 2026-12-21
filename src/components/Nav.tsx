"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { INSTAGRAM_URL, NAV, WHATSAPP_URL } from "@/data/brand";
import { useActiveSection, useScrolled } from "@/hooks/useActiveSection";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

const IDS = NAV.filter((item) => item.id !== "why").map((item) => item.id);

function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <svg
        viewBox="0 0 34 26"
        aria-hidden="true"
        className="h-6 w-8 shrink-0"
        fill="none"
      >
        <path
          d="M1 24 L11.5 5 L17.5 15.5 L22 8.5 L33 24 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M11.5 5 L15.4 11.8 L13.2 12.6 L11.5 9.6 L9.4 12.7 L7.4 11.9 Z"
          fill="#B9DCEB"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-semibold tracking-wide md:text-lg">
          Explore with Ashiq
        </span>
        <span className="label mt-1 text-[8.5px] opacity-70">
          Gulmarg · Kashmir
        </span>
      </span>
    </span>
  );
}

export function Nav() {
  const scrolled = useScrolled(40);
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  // Close the mobile panel on Escape and lock the page behind it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-snow/10 bg-alpine/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 md:h-20 md:px-10 xl:px-16"
        >
          <a
            href="#home"
            className="text-snow transition-opacity hover:opacity-80"
          >
            <span className="sr-only">Explore with Ashiq — home</span>
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV.filter((item) => item.id !== "why").map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`label relative py-2 text-[11px] transition-colors duration-300 ${
                      isActive
                        ? "text-snow"
                        : "text-snow/60 hover:text-snow"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-ice transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ashiq on Instagram"
              className="hidden h-10 w-10 items-center justify-center border border-snow/25 text-snow transition-all hover:border-snow hover:bg-snow hover:text-alpine sm:flex"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label group hidden items-center gap-2.5 border border-snow/30 px-4 py-3 text-[10px] text-snow transition-all duration-300 hover:border-snow hover:bg-snow hover:text-alpine md:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
              Let&apos;s Connect
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center border border-snow/25 text-snow transition-colors hover:bg-snow hover:text-alpine lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.6} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-alpine px-5 pb-10 pt-24 md:px-10 lg:hidden"
          >
            <ul className="flex flex-col gap-1 border-t border-snow/10 pt-4">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * i,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-b border-snow/10"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4"
                  >
                    <span className="label text-[10px] text-ice/70">
                      {item.index}
                    </span>
                    <span className="font-display text-3xl font-medium text-snow transition-colors hover:text-ice md:text-4xl">
                      {item.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label flex items-center justify-center gap-3 bg-snow px-6 py-4 text-[11px] text-alpine"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Let&apos;s Connect on WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label flex items-center justify-center gap-3 border border-snow/30 px-6 py-4 text-[11px] text-snow"
              >
                <InstagramIcon className="h-4 w-4" />
                @ashiiq.alii
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
