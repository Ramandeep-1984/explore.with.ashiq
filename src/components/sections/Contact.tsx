"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/data/brand";
import { CONTACT_ROWS } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Contact() {
  return (
    <section id="contact" className="relative bg-alpine py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead
              tone="dark"
              index="07"
              eyebrow="Start the Conversation"
              title={
                <>
                  Let&apos;s Plan Your <span className="italic text-ice">
                    Gulmarg
                  </span>{" "}
                  Experience
                </>
              }
              intro="Have a trip planned or looking to explore Gulmarg? Get in touch with Ashiq and start planning your mountain experience."
            />

            <Reveal delay={0.1} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label group inline-flex items-center justify-center gap-4 bg-snow px-8 py-5 text-[12px] text-alpine transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
              >
                <WhatsAppIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
                Message Ashiq on WhatsApp
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.8}
                />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="label group inline-flex items-center justify-center gap-3 border border-snow/30 px-7 py-5 text-[11px] text-snow transition-all duration-300 hover:border-snow hover:bg-snow/10"
              >
                <InstagramIcon className="h-4 w-4" />
                @ashiiq.alii
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.8}
                />
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="label mt-6 max-w-md text-[9.5px] leading-loose text-snow/70">
                Your message opens in WhatsApp with everything written for you —
                press Send and Ashiq replies personally.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="border-t border-snow/15">
              {CONTACT_ROWS.map((row) => {
                const content = (
                  <span className="flex items-baseline justify-between gap-6 py-5">
                    <span className="label shrink-0 text-[10px] text-ice/80">
                      {row.label}
                    </span>
                    <span className="text-right text-[15px] leading-snug text-snow transition-colors duration-300 group-hover:text-ice md:text-base">
                      {row.value}
                    </span>
                  </span>
                );

                return (
                  <div
                    key={row.label}
                    className="group border-b border-snow/15"
                  >
                    {"href" in row && row.href ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${row.label}: ${row.value} (opens in a new tab)`}
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </dl>

            <p className="label mt-8 flex items-start gap-3 text-[10px] leading-loose text-snow/60">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-ice"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              Chandoosa is Ashiq&apos;s home — everything you ask about, he has
              walked himself.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
