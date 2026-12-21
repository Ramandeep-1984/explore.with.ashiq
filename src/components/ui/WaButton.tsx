import type { ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Variant = "solid" | "outline" | "outlineLight" | "light";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

const SIZES = {
  sm: "px-4 py-2.5 text-[10px] gap-2",
  md: "px-6 py-3.5 text-[11px] gap-2.5",
  lg: "px-7 py-4.5 text-xs gap-3",
} as const;

const VARIANTS: Record<Variant, string> = {
  solid:
    "bg-alpine text-snow hover:bg-pine shadow-[0_14px_34px_-18px_rgba(16,37,34,0.9)]",
  light: "bg-snow text-alpine hover:bg-ice",
  outline:
    "border border-alpine/25 text-alpine hover:border-alpine hover:bg-alpine hover:text-snow",
  outlineLight:
    "border border-snow/35 text-snow hover:border-snow hover:bg-snow hover:text-alpine",
};

/** Monochrome WhatsApp call-to-action with the brand-green glyph. */
export function WaButton({
  href,
  children,
  variant = "solid",
  size = "md",
  className = "",
  ariaLabel,
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center font-nav font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
    >
      <WhatsAppIcon
        className={`${size === "lg" ? "h-5 w-5" : "h-4 w-4"} transition-transform duration-300 group-hover:scale-110`}
      />
      <span>{children}</span>
    </a>
  );
}
