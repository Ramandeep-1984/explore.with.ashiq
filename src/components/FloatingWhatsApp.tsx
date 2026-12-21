"use client";

import { WHATSAPP_URL } from "@/data/brand";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Persistent WhatsApp button, bottom-right on every screen size.
 * Opens a prefilled chat — the visitor presses Send inside WhatsApp.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ashiq on WhatsApp (opens WhatsApp with a prefilled message)"
      className="group fixed bottom-4 right-4 z-40 flex items-center gap-3 md:bottom-6 md:right-6"
    >
      <span className="label pointer-events-none hidden translate-x-2 border border-alpine/10 bg-snow px-3 py-2 text-[10px] text-alpine opacity-0 shadow-[0_12px_30px_-16px_rgba(16,37,34,0.7)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:block">
        Chat with Ashiq
      </span>
      <span className="wa-pulse relative flex h-14 w-14 items-center justify-center rounded-full bg-pine text-snow shadow-[0_16px_36px_-14px_rgba(16,37,34,0.85)] ring-1 ring-snow/20 transition-transform duration-300 group-hover:scale-105 md:h-16 md:w-16">
        <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" title="WhatsApp" />
      </span>
    </a>
  );
}
