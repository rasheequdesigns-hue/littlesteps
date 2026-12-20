import type { SVGProps } from "react";
import { FootprintShapes } from "@/components/brand/footsteps";

/**
 * ============================================================================
 * Little Steps - Logo lockup (mark + wordmark)
 * ============================================================================
 * The mark is a hand-built SVG: a soft squircle badge carrying the two
 * footprints motif, so it is always a crisp, scalable vector (never an emoji or
 * a generic icon-font glyph). The wordmark is a typographic lockup set in the
 * brand display face ("Baloo 2") with deliberate tracking and a two-tone
 * weighting, and it always travels together with the symbol.
 *
 * Variants
 *   horizontal - primary lockup (mark beside the wordmark)
 *   stacked    - mark above the wordmark
 *   icon       - mark only (app nav, small spaces)
 *   mono       - single-colour lockup (currentColor)
 *   white      - lockup tuned for dark backgrounds
 *   favicon    - compact square mark for the browser tab
 *   social     - filled square mark for social profile avatars
 * ============================================================================
 */

export type LogoVariant =
  | "horizontal"
  | "stacked"
  | "icon"
  | "mono"
  | "white"
  | "favicon"
  | "social";

export type LogoTone = "default" | "mono" | "inverse";

type LogoSize = "sm" | "md" | "lg";

const MARK_SIZE: Record<LogoSize, number> = { sm: 36, md: 44, lg: 56 };
const WORD_SIZE: Record<LogoSize, string> = {
  sm: "text-[15px]",
  md: "text-[18px]",
  lg: "text-[22px]",
};
const TAG_SIZE: Record<LogoSize, string> = {
  sm: "text-[8px]",
  md: "text-[9px]",
  lg: "text-[10px]",
};

interface MarkProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  tone?: LogoTone;
  size?: number;
}

/**
 * LittleStepsMark
 * ---------------
 * The icon-only brand mark: two little footprints inside a soft squircle.
 */
export function LittleStepsMark({
  tone = "default",
  size = 44,
  className,
  ...rest
}: MarkProps) {
  const badge =
    tone === "inverse" ? "var(--ls-cream, #FFF9F0)" : "var(--ls-forest, #244C38)";
  const footA =
    tone === "mono"
      ? "currentColor"
      : tone === "inverse"
        ? "var(--ls-forest, #244C38)"
        : "var(--ls-cream, #FFF9F0)";
  const footB =
    tone === "mono"
      ? "currentColor"
      : tone === "inverse"
        ? "var(--ls-fresh, #65A66F)"
        : "var(--ls-sunshine, #FFD76A)";

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {tone !== "mono" ? (
        <rect width="64" height="64" rx="20" fill={badge} />
      ) : null}
      <g transform="translate(15 15) scale(0.62)">
        <FootprintShapes fill={footA} />
      </g>
      <g transform="translate(34 29) scale(0.62)">
        <FootprintShapes fill={footB} />
      </g>
    </svg>
  );
}

/* --------------------------------------------------------------- Wordmark */

function Wordmark({
  tone,
  size,
  showTagline,
  text,
}: {
  tone: LogoTone;
  size: LogoSize;
  showTagline: boolean;
  text: string;
}) {
  const words = text.split(" ");
  const first = words[0] ?? "LITTLE";
  const rest = words.slice(1).join(" ") || "STEPS";

  const firstColor =
    tone === "inverse" ? "text-white" : tone === "mono" ? "" : "text-forest";
  const restColor =
    tone === "inverse"
      ? "text-sage-200"
      : tone === "mono"
        ? ""
        : "text-fresh-600";
  const tagColor =
    tone === "inverse" ? "text-white/70" : tone === "mono" ? "opacity-70" : "text-ink-faint";

  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-display font-extrabold uppercase leading-none ${WORD_SIZE[size]} ${tone === "mono" ? "text-current" : ""}`}
        style={{ letterSpacing: "0.16em" }}
      >
        <span className={firstColor}>{first}</span>{" "}
        <span className={restColor}>{rest}</span>
      </span>
      {showTagline ? (
        <span
          className={`mt-1 font-sans font-bold uppercase ${TAG_SIZE[size]} ${tagColor}`}
          style={{ letterSpacing: "0.26em" }}
        >
          Big Dreams Begin Here.
        </span>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------ Logo lockup */

interface LittleStepsLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  /** Show the "Big Dreams Begin Here." tagline under the wordmark. */
  showTagline?: boolean;
  /** Override the wordmark text (defaults to "LITTLE STEPS"). */
  wordmark?: string;
  /** Accessible label for the whole lockup. */
  title?: string;
  className?: string;
}

/**
 * LittleStepsLogo
 * ---------------
 * The single source of truth for the Little Steps lockup across the public site
 * and the admin dashboard.
 */
export function LittleStepsLogo({
  variant = "horizontal",
  size = "md",
  showTagline = false,
  wordmark = "LITTLE STEPS",
  title = "Little Steps",
  className = "",
}: LittleStepsLogoProps) {
  const tone: LogoTone =
    variant === "mono" ? "mono" : variant === "white" ? "inverse" : "default";

  /* -------------------------------------------------- icon-only variants */
  if (variant === "icon" || variant === "favicon") {
    return (
      <LittleStepsMark
        tone="default"
        size={variant === "favicon" ? MARK_SIZE[size] - 8 : MARK_SIZE[size]}
        className={className}
        role="img"
        aria-label={title}
      />
    );
  }

  if (variant === "social") {
    return (
      <span
        className={`inline-grid place-items-center rounded-[28%] bg-forest ${className}`}
        role="img"
        aria-label={title}
        style={{
          width: MARK_SIZE[size] * 2,
          height: MARK_SIZE[size] * 2,
          padding: MARK_SIZE[size] * 0.34,
        }}
      >
        <LittleStepsMark tone="default" size={MARK_SIZE[size] * 1.32} />
      </span>
    );
  }

  /* ------------------------------------------- stacked / horizontal lockup */
  const stacked = variant === "stacked";
  const markTone: LogoTone = tone === "inverse" ? "inverse" : tone;

  return (
    <span
      role="img"
      aria-label={title}
      className={`inline-flex ${stacked ? "flex-col items-center gap-2 text-center" : "items-center gap-2.5"} ${className}`}
    >
      <LittleStepsMark tone={markTone} size={MARK_SIZE[size]} />
      <Wordmark
        tone={tone}
        size={size}
        showTagline={showTagline}
        text={wordmark}
      />
    </span>
  );
}
