"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { useI18n } from "@/components/language-provider";

/* ------------------------------------------------------- Editable placeholder */

/**
 * PlaceholderChip
 * ---------------
 * Visually flags values that are not yet verified by the school office
 * (phone numbers, fees, dates, address...). Search-friendly wording makes the
 * remaining TODO obvious to whoever fills in the real content later.
 */
export function PlaceholderChip({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <span
      title={t("common.placeholderHint")}
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-sun-600/60 bg-sun-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sun-700 ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sun-500" />
      {label}
    </span>
  );
}

/* ----------------------------------------------------------- Section heading */

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  /** Heading level - keeps the document outline semantic. */
  as?: "h2" | "h3";
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Heading = "h2",
  id,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <Reveal className={`flex max-w-3xl flex-col ${alignment}`}>
      {eyebrow ? (
        <span className="eyebrow">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
          {eyebrow}
        </span>
      ) : null}
      <Heading
        id={id}
        className="mt-4 font-display text-3xl font-extrabold leading-tight text-forest text-balance sm:text-4xl lg:text-[2.6rem]"
      >
        {title}
      </Heading>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-ink-soft text-pretty sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}

/* ------------------------------------------------------------ Reveal wrapper */

export function Stagger({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  // Cap the stagger so long grids don't feel slow.
  return (
    <Reveal delay={Math.min(index, 6) * 80} className={className}>
      {children}
    </Reveal>
  );
}

/* ------------------------------------------------------------------- Buttons */

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold transition-all duration-300 focus-visible:outline-none sm:text-base";

export const buttonPrimary = `${buttonBase} bg-forest text-white shadow-soft hover:bg-forest-800 hover:shadow-glow active:scale-[0.98]`;

export const buttonAccent = `${buttonBase} bg-leaf-600 text-white shadow-soft hover:bg-leaf-700 hover:shadow-glow active:scale-[0.98]`;

export const buttonGhost = `${buttonBase} border-2 border-forest/15 bg-white/70 text-forest backdrop-blur hover:border-forest/40 hover:bg-white active:scale-[0.98]`;

/* ------------------------------------------------------------- Icon bubble */

const accentMap = {
  forest: "bg-forest/10 text-forest",
  leaf: "bg-leaf-100 text-leaf-800",
  sun: "bg-sun-100 text-sun-700",
} as const;

export function IconBubble({
  name,
  accent = "leaf",
  size = "md",
}: {
  name: string;
  accent?: keyof typeof accentMap;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-12 w-12";
  const icon = size === "lg" ? 26 : size === "sm" ? 18 : 22;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl ${dims} ${accentMap[accent]}`}
    >
      <Icon name={name} size={icon} />
    </span>
  );
}

/* ------------------------------------------------------------ Back to top */

export function BackToTop() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/80 transition hover:border-white/40 hover:text-white"
    >
      <Icon name="arrowUp" size={15} className="transition group-hover:-translate-y-0.5" />
      {t("common.backToTop")}
    </a>
  );
}
