"use client";

import { DESTINATIONS, DESTINATION_NOTE } from "@/data/content";
import { WHATSAPP_URL } from "@/data/brand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartImage } from "@/components/ui/SmartImage";

export function Destinations() {
  return (
    <section id="destinations" className="relative bg-snow py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <SectionHead
          index="04"
          eyebrow="The Ground"
          title={
            <>
              Explore the Beauty of <span className="italic">Gulmarg</span>
            </>
          }
          intro="Six places Ashiq knows first-hand, from the meadow itself to the road that climbs up to it."
        />

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {DESTINATIONS.map((destination, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={destination.id}>
                <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div
                    className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}
                  >
                    <figure className="group relative">
                      <div className="overflow-hidden">
                        <SmartImage
                          src={destination.image.src}
                          alt={destination.image.alt}
                          className="aspect-[5/4] w-full"
                          imgClassName="object-[50%_42%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <figcaption className="label mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] text-slate">
                        <span className="h-px w-6 bg-glacier/60" aria-hidden="true" />
                        {destination.image.caption}
                        <span className="text-glacier/80">
                          · {destination.image.credit}
                        </span>
                      </figcaption>
                    </figure>
                  </div>

                  <div
                    className={`md:col-span-5 ${flip ? "md:order-1" : ""} ${
                      flip ? "md:translate-y-4" : "md:-translate-y-2"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="label text-[11px] text-glacier tabular-nums">
                        {destination.index}
                      </span>
                      <span
                        className="h-px flex-1 bg-alpine/15"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.05] tracking-[-0.015em] text-alpine">
                      {destination.name}
                    </h3>

                    <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.75] text-slate md:text-base">
                      {destination.description}
                    </p>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label mt-6 inline-flex items-center gap-2.5 border-b border-alpine/30 pb-1 text-[10px] text-alpine transition-all duration-300 hover:border-alpine hover:gap-4"
                      aria-label={`Ask Ashiq about ${destination.name} on WhatsApp`}
                    >
                      Explore {destination.name}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="label mt-16 max-w-4xl border-t border-alpine/15 pt-6 text-[10px] leading-loose text-slate">
            {DESTINATION_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
