"use client";

import { useState, type CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  /** Applied to the wrapper (sizing, aspect ratio, position). */
  className?: string;
  /** Applied to the <img> itself (object-position, hover scale). */
  imgClassName?: string;
  priority?: boolean;
  style?: CSSProperties;
  /** "cover" fills the frame, "contain" letterboxes (lightbox). */
  fit?: "cover" | "contain";
};

/**
 * Responsive image with lazy loading, async decoding and a graceful
 * designed fallback if a remote photograph ever fails to load.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  style,
  fit = "cover",
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative isolate overflow-hidden ${
        fit === "cover" ? "bg-ice/50" : ""
      } ${className}`}
      style={style}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-snow via-ice/70 to-glacier/50 p-4"
        >
          <svg
            viewBox="0 0 120 80"
            aria-hidden="true"
            className="mt-auto h-24 w-full text-alpine/35"
            preserveAspectRatio="none"
          >
            <path
              d="M0 70 L26 34 L42 50 L64 18 L86 46 L100 32 L120 62 L120 80 L0 80 Z"
              fill="currentColor"
            />
          </svg>
          <span className="label absolute bottom-3 left-4 text-[10px] text-alpine/60">
            Photograph unavailable
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${imgClassName}`}
        />
      )}
    </div>
  );
}
