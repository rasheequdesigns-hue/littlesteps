"use client";

import { Reveal } from "@/components/reveal";

/**
 * ============================================================================
 * Little Steps - BrandSectionHeading
 * ============================================================================
 * The shared section heading: a soft "eyebrow" chip above a rounded display
 * title, with an optional supporting line. Used on every page so the type
 * scale, colour and spacing stay identical everywhere.
 * ============================================================================
 */

interface BrandSectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  /** Heading level - keeps the document outline semantic. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** `light` inverts the colours for headings placed on dark sections. */
  tone?: "dark" | "light";
  className?: string;
}

export function BrandSectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Heading = "h2",
  id,
  tone = "dark",
  className = "",
}: BrandSectionHeadingProps) {
  const alignment =
    align === "center"
      ? "text-center mx-auto items-center"
      : "text-left items-start";

  const eyebrowClass =
    tone === "light"
      ? "inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/90"
      : "eyebrow";

  const titleClass =
    tone === "light"
      ? "text-white"
      : "text-forest";

  return (
    <Reveal className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <span className={eyebrowClass}>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${tone === "light" ? "bg-sunshine" : "bg-fresh-600"}`}
          />
          {eyebrow}
        </span>
      ) : null}
      <Heading
        id={id}
        className={`mt-4 font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-[2.6rem] ${titleClass}`}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed text-pretty sm:text-lg ${
            tone === "light" ? "text-white/80" : "text-ink-soft"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
