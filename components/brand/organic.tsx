import type { CSSProperties, ReactNode, SVGProps } from "react";

/**
 * ============================================================================
 * Little Steps - Organic rounded shape design system
 * ============================================================================
 * One shared visual language of soft, natural, Montessori-inspired forms:
 * rounded blobs, leaf shapes, arches, pebbles and gentle section dividers.
 * These are reusable SVG assets + CSS utilities, never one-off shapes, so the
 * whole site keeps a single, art-directed silhouette.
 *
 *   OrganicShape     - a decorative background form (blob / leaf / arch / ...)
 *   OrganicImageMask - an organic frame that clips an image or any content
 *   OrganicDivider   - a smooth SVG section transition (wave / curve / drip)
 * ============================================================================
 */

export type OrganicShapeName =
  | "blob"
  | "pebble"
  | "leaf"
  | "arch"
  | "drop"
  | "squircle";

/** SVG geometry for each organic form, all normalised to a 200 x 200 box. */
const shapePaths: Record<OrganicShapeName, string> = {
  blob: "M108 6C156 4 196 44 190 96C184 150 146 194 96 190C44 186 6 148 10 94C14 42 56 8 108 6Z",
  pebble:
    "M100 14C150 14 186 50 186 100C186 152 152 186 100 186C48 186 14 152 14 100C14 50 50 14 100 14Z",
  leaf: "M26 174C26 94 96 24 176 24C176 104 106 174 26 174Z",
  arch: "M12 188V104A88 88 0 0 1 188 104V188Z",
  drop: "M100 10C150 78 180 110 180 140C180 176 148 188 100 188C52 188 20 176 20 140C20 110 50 78 100 10Z",
  squircle:
    "M44 12H156A32 32 0 0 1 188 44V156A32 32 0 0 1 156 188H44A32 32 0 0 1 12 156V44A32 32 0 0 1 44 12Z",
};

/* ------------------------------------------------------------- OrganicShape */

interface OrganicShapeProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  /** Which organic form to draw. */
  shape?: OrganicShapeName;
  /** Fill colour (any CSS colour / brand token). */
  fill?: string;
  /** Opacity (0-1). */
  opacity?: number;
  /** Rotate the form, in degrees. */
  rotate?: number;
  /** Flip horizontally (mirror). */
  flip?: boolean;
  /** Extra CSS classes (position it with absolute/inset utilities). */
  className?: string;
  style?: CSSProperties;
}

/**
 * OrganicShape
 * ------------
 * A single decorative organic form. Position it with Tailwind (e.g.
 * `className="absolute -left-10 top-16 h-72 w-72"`) and tint it with any brand
 * colour. Purely decorative - always aria-hidden.
 */
export function OrganicShape({
  shape = "blob",
  fill = "var(--ls-sage, #A8C5A0)",
  opacity = 1,
  rotate = 0,
  flip = false,
  className = "",
  style,
  ...rest
}: OrganicShapeProps) {
  const transform = [
    rotate ? `rotate(${rotate} 100 100)` : "",
    flip ? "translate(200 0) scale(-1 1)" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
      {...rest}
    >
      <path
        d={shapePaths[shape]}
        fill={fill}
        opacity={opacity}
        transform={transform || undefined}
      />
    </svg>
  );
}

/* --------------------------------------------------------- OrganicImageMask */

interface OrganicImageMaskProps {
  children: ReactNode;
  /**
   * Frame silhouette. Maps to the `.organic-*` border-radius utilities so the
   * mask clips real images reliably in every browser.
   */
  shape?: "blob" | "pebble" | "leaf" | "arch" | "squircle" | "drop";
  className?: string;
  /** Adds a soft on-brand ring around the frame. */
  ring?: boolean;
  style?: CSSProperties;
}

export function OrganicImageMask({
  children,
  shape = "pebble",
  className = "",
  ring = false,
  style,
}: OrganicImageMaskProps) {
  const ringClass = ring
    ? "ring-1 ring-forest/10 ring-offset-4 ring-offset-cream"
    : "";
  return (
    <div
      className={`relative overflow-hidden organic-${shape} ${ringClass} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------- OrganicDivider */

export type DividerVariant = "wave" | "curve" | "drip" | "soft";

interface OrganicDividerProps {
  variant?: DividerVariant;
  /** Fill colour of the divider (usually the next section's background). */
  fill?: string;
  /** Flip vertically to sit at the top of a section. */
  flip?: boolean;
  className?: string;
  style?: CSSProperties;
}

const dividerPaths: Record<DividerVariant, string> = {
  // A long, calm wave
  wave: "M0 46C220 118 430 4 720 40C1010 76 1220 8 1440 48V120H0Z",
  // A gentle single-direction curve
  curve: "M0 120V70C360 6 720 6 1080 62C1260 90 1360 96 1440 84V120Z",
  // Playful rounded drips
  drip: "M0 120V72C120 72 150 118 250 118C400 118 420 30 560 30C700 30 720 122 860 122C1000 122 1030 24 1170 24C1310 24 1330 96 1440 96V120Z",
  // A very subtle shallow curve
  soft: "M0 120V96C360 40 1080 40 1440 96V120Z",
};

/**
 * OrganicDivider
 * --------------
 * A smooth organic transition between two sections. Drop it at the bottom of a
 * section and fill it with the *next* section's colour for a seamless blend.
 */
export function OrganicDivider({
  variant = "wave",
  fill = "var(--ls-cream, #FFF9F0)",
  flip = false,
  className = "",
  style,
}: OrganicDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full leading-[0] ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-full w-full"
        style={{ transform: flip ? "rotate(180deg)" : undefined }}
      >
        <path d={dividerPaths[variant]} fill={fill} />
      </svg>
    </div>
  );
}
