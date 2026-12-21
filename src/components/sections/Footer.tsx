"use client";

import { INSTAGRAM_URL, NAV, SITE, WHATSAPP_URL } from "@/data/brand";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-snow/10 bg-alpine pb-28 pt-16 text-snow md:pb-20 md:pt-20">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Explore with Ashiq
            </p>
            <p className="mt-3 max-w-sm font-display text-base italic text-ice md:text-lg">
              {SITE.tagline}
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Ashiq"
                className="flex h-11 w-11 items-center justify-center border border-snow/25 text-snow transition-all hover:border-snow hover:bg-snow hover:text-alpine"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ashiq on Instagram"
                className="flex h-11 w-11 items-center justify-center border border-snow/25 text-snow transition-all hover:border-snow hover:bg-snow hover:text-alpine"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label text-[10px] text-ice">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[15px] text-snow/70 transition-colors hover:text-snow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-[10px] text-ice">Find Ashiq</p>
            <ul className="mt-5 space-y-3 text-[15px] text-snow/70">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-snow"
                >
                  +91 6006912474
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-snow"
                >
                  @ashiiq.alii
                </a>
              </li>
              <li className="leading-relaxed">
                Chandoosa, Baramulla,
                <br />
                Kashmir, India
              </li>
              <li className="leading-relaxed text-snow/70">
                English · Hindi · Urdu · Kashmiri · Punjabi · Gojri
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-snow/10 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="label text-[9.5px] text-snow/70">
            © {year} Explore with Ashiq. All rights reserved.
          </p>
          <p className="label text-[9.5px] text-snow/70">
            Chandoosa, Baramulla, Kashmir, India
          </p>
        </div>
      </div>
    </footer>
  );
}
