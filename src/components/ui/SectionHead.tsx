import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
};

/**
 * The signature section head: two-digit index, hairline rule,
 * tracked small-caps eyebrow, then the Playfair display title.
 */
export function SectionHead({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
}: Props) {
  const dark = tone === "dark";

  return (
    <Reveal className="max-w-3xl">
      <div className="flex items-center gap-4">
        <span
          className={`label ${dark ? "text-ice" : "text-glacier"} tabular-nums`}
        >
          {index}
        </span>
        <span
          aria-hidden="true"
          className={`h-px w-10 md:w-16 ${dark ? "bg-snow/30" : "bg-alpine/25"}`}
        />
        <span className={`label ${dark ? "text-snow/70" : "text-slate"}`}>
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-6 font-display text-[clamp(2.1rem,5vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.015em] ${
          dark ? "text-snow" : "text-alpine"
        }`}
      >
        {title}
      </h2>

      {intro ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${
            dark ? "text-mist/85" : "text-slate"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
