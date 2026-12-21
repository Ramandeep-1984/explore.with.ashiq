"use client";

import { Camera, Snowflake } from "lucide-react";
import { ABOUT_PARAGRAPHS, ABOUT_STATS } from "@/data/content";
import { PHOTOGRAPHS } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartImage } from "@/components/ui/SmartImage";

export function About() {
  return (
    <section id="about" className="relative bg-snow py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Plate */}
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div className="relative">
                <SmartImage
                  src={PHOTOGRAPHS.villageWithBoard.src}
                  alt={PHOTOGRAPHS.villageWithBoard.alt}
                  className="aspect-[3/4] w-full"
                  imgClassName="object-[50%_42%]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-glacier/45 sm:block"
                />
              </div>
              <figcaption className="label mt-6 flex items-center gap-3 text-[10px] text-slate">
                <span className="h-px w-8 bg-glacier/60" aria-hidden="true" />
                {PHOTOGRAPHS.villageWithBoard.caption} — Gulmarg
              </figcaption>
            </figure>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-7">
            <SectionHead
              index="02"
              eyebrow="The Guide"
              title={
                <>
                  Meet Your Mountain <span className="italic">Companion</span>
                </>
              }
            />

            <Reveal delay={0.1} className="mt-8 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className={
                    i === 0
                      ? "font-display text-xl leading-snug text-alpine md:text-2xl"
                      : "max-w-[62ch] text-base leading-[1.75] text-slate md:text-[17px]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
                {ABOUT_STATS.map((stat) => (
                  <div key={stat.label} className="border-t border-alpine/15 pt-4">
                    {"value" in stat && stat.value ? (
                      <dd className="font-display text-3xl font-bold leading-none text-alpine md:text-4xl">
                        {stat.value}
                      </dd>
                    ) : stat.icon === "camera" ? (
                      <Camera
                        className="h-7 w-7 text-glacier"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    ) : (
                      <Snowflake
                        className="h-7 w-7 text-glacier"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    )}
                    <dt className="label mt-3 text-[10px] leading-relaxed text-slate">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
