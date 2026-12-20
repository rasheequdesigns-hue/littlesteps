import type { ReactNode } from "react";

/**
 * ============================================================================
 * Little Steps - BrandCard
 * ============================================================================
 * The shared surface primitive: generous 28px corners, a whisper-soft shadow
 * and a hairline forest border, optionally lifting on hover. Tones let a card
 * pick a role from the brand palette without any bespoke styling per section.
 * ============================================================================
 */

export type CardTone =
  | "surface"
  | "cream"
  | "sage"
  | "sun"
  | "peach"
  | "forest";

const tones: Record<CardTone, string> = {
  surface: "bg-white border-forest/10 text-ink",
  cream: "bg-cream-50 border-forest/10 text-ink",
  sage: "bg-sage-50 border-sage-200 text-ink",
  sun: "bg-sun-50 border-sun-200 text-ink",
  peach: "bg-peach-50 border-peach-200 text-ink",
  forest: "bg-forest border-forest-800 text-white",
};

interface BrandCardProps {
  children: ReactNode;
  tone?: CardTone;
  /** Enable the soft hover lift + shadow bloom. */
  hover?: boolean;
  /** Apply the default inner padding (turn off for image-led cards). */
  padded?: boolean;
  as?: "div" | "article" | "li" | "section";
  className?: string;
}

export function BrandCard({
  children,
  tone = "surface",
  hover = false,
  padded = true,
  as: Tag = "div",
  className = "",
}: BrandCardProps) {
  return (
    <Tag
      className={`relative rounded-[28px] border shadow-soft ${
        hover ? "lift hover:shadow-card" : ""
      } ${padded ? "p-6 sm:p-7" : ""} ${tones[tone]} ${className}`}
    >
      {children}
    </Tag>
  );
}
