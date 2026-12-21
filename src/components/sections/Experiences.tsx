"use client";

import { EXPERIENCES } from "@/data/content";
import { PHOTOGRAPHS } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartImage } from "@/components/ui/SmartImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Experiences() {
  return (
    <section id="experiences" className="relative bg-alpine py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <SectionHead
          tone="dark"
          index="03"
          eyebrow="What Ashiq Does"
          title={
            <>
              Experiences <span className="italic text-ice">Beyond</span>{" "}
              Ordinary
            </>
          }
          intro="Four things Ashiq makes himself, and four winter experiences he plans with you — with the parts that need independent operators stated plainly."
        />

        <ul className="mt-14 border-t border-snow/15 md:mt-20">
          {EXPERIENCES.map((experience, i) => (
            <Reveal
              key={experience.id}
              as="li"
              delay={Math.min(i * 0.05, 0.3)}
              className="group block border-b border-snow/15"
            >
              <div>
                <div className="flex items-start gap-4 py-6 md:gap-8 md:py-8">
                  <span className="label mt-1.5 shrink-0 text-[11px] text-ice/80 tabular-nums">
                    {experience.index}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <h3 className="font-display text-xl font-semibold leading-tight text-snow transition-colors duration-300 group-hover:text-ice md:text-[26px]">
                        {experience.title}
                      </h3>
                      <span className="label border border-snow/25 px-2 py-1 text-[9px] text-snow/70">
                        {experience.availabilityLabel}
                      </span>
                    </div>

                    <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-mist/80 md:text-[15px]">
                      {experience.description}
                    </p>

                    {experience.note ? (
                      <p className="mt-3 max-w-[58ch] border-l border-ice/40 pl-3 text-[13px] leading-relaxed text-ice/80">
                        {experience.note}
                      </p>
                    ) : null}

                    {/* Mobile: the photograph as a full-width band */}
                    <div className="mt-4 overflow-hidden sm:hidden">
                      <SmartImage
                        src={PHOTOGRAPHS[experience.photoId].src}
                        alt={PHOTOGRAPHS[experience.photoId].alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="object-[50%_38%]"
                      />
                    </div>

                    <a
                      href={experience.enquiry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label mt-5 inline-flex items-center gap-2.5 border border-snow/30 px-4 py-2.5 text-[10px] text-snow transition-all duration-300 hover:border-snow hover:bg-snow hover:text-alpine"
                      aria-label={`${experience.enquiry.label} about ${experience.title} on WhatsApp`}
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      {experience.enquiry.label} on WhatsApp
                    </a>
                  </div>

                  <div className="hidden w-24 shrink-0 overflow-hidden sm:block md:w-40">
                    <SmartImage
                      src={PHOTOGRAPHS[experience.photoId].src}
                      alt={PHOTOGRAPHS[experience.photoId].alt}
                      className="aspect-[3/4] w-full"
                      imgClassName="opacity-85 saturate-[0.9] transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-100"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="label mt-10 max-w-3xl text-[10px] leading-loose text-snow/70">
            Skiing, snowboarding and guided winter activities are coordinated
            with independent operators. Equipment, permissions and seasonal
            availability are outside Ashiq&apos;s control — he will always tell
            you what is possible on the day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
