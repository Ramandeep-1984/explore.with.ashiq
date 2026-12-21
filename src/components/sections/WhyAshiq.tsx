"use client";

import {
  Camera,
  HeartHandshake,
  Languages,
  Map,
  MessageCircle,
  MountainSnow,
  Snowflake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { WHY_POINTS } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

const ICONS: Record<string, LucideIcon> = {
  mountain: MountainSnow,
  heart: HeartHandshake,
  map: Map,
  languages: Languages,
  camera: Camera,
  snowflake: Snowflake,
  message: MessageCircle,
  sparkles: Sparkles,
};

export function WhyAshiq() {
  return (
    <section id="why" className="relative bg-snow py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 xl:px-16">
        <SectionHead
          index="06"
          eyebrow="The Difference"
          title={
            <>
              Why Explore With <span className="italic">Ashiq</span>?
            </>
          }
          intro="No agency, no scripts — one person who has spent his own eight winters learning this valley."
        />

        <ul className="mt-14 grid gap-x-12 md:grid-cols-2 md:mt-20">
          {WHY_POINTS.map((point, i) => {
            const Icon = ICONS[point.icon];
            return (
              <Reveal
                key={point.title}
                as="li"
                delay={Math.min(i * 0.05, 0.25)}
                className="group flex items-start gap-5 border-t border-alpine/15 py-6"
              >
                <span className="contents">
                  <span className="label mt-1 w-6 shrink-0 text-[10px] text-glacier tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-alpine/15 text-pine transition-all duration-300 group-hover:border-glacier group-hover:bg-ice/40">
                    {Icon ? (
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="label block text-[11px] text-alpine">
                      {point.title}
                    </span>
                    <span className="mt-2 block max-w-[42ch] text-[15px] leading-relaxed text-slate">
                      {point.text}
                    </span>
                  </span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
