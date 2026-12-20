import type { CSSProperties, SVGProps } from "react";

/**
 * ============================================================================
 * Little Steps - Custom illustrated footsteps motif
 * ============================================================================
 * The single most recognisable element of the Little Steps identity: a pair of
 * friendly, rounded little footprints. Everything here is hand-drawn as clean,
 * scalable vector geometry (no emoji, no generic stock glyphs) so the motif
 * stays crisp from a 14px bullet to a full-page hero illustration.
 *
 * A footprint is built from four soft toe ovals above one organically rounded
 * sole. The geometry lives in a 24 x 32 box, which keeps every variant below
 * perfectly consistent and easy to recompose.
 *
 * Exports
 *   FootprintShapes  - the raw footprint geometry (one `<g>` worth of shapes)
 *   FootstepsIcon    - 5 ready-made variations (primary / walk / mono / animated)
 *   FootstepsPattern - a small decorative tiled footprint pattern
 * ============================================================================
 */

/** The footprint geometry box. */
export const FOOTPRINT_VIEWBOX = "0 0 24 32";

/* --------------------------------------------------------------- Geometry */

/**
 * The raw footprint: four toes + a rounded sole, drawn with the same friendly
 * curvature at every size. Fill is supplied by the caller so a single shape can
 * render in forest, sage, cream or any future tint.
 */
export function FootprintShapes({ fill }: { fill: string }) {
  return (
    <>
      {/* Toes - soft rounded ovals arcing across the top of the foot */}
      <ellipse cx="8" cy="7.2" rx="2.8" ry="3.2" fill={fill} />
      <ellipse cx="13" cy="5.2" rx="2.3" ry="2.6" fill={fill} />
      <ellipse cx="17.1" cy="6.6" rx="2" ry="2.3" fill={fill} />
      <ellipse cx="20.2" cy="9.3" rx="1.6" ry="1.9" fill={fill} />
      {/* Sole - a single organic rounded form */}
      <path
        d="M12.3 10.8C16.2 10.8 18.6 13.9 18.6 18C18.6 23.7 16.2 28.6 12.3 28.6C8.4 28.6 6 23.7 6 18C6 13.9 8.4 10.8 12.3 10.8Z"
        fill={fill}
      />
    </>
  );
}

/* --------------------------------------------------------------- Variations */

export type FootstepsVariant = "primary" | "pair" | "walk" | "mono" | "animated";

interface FootstepsIconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  /** Which of the five motif variations to draw. Defaults to `primary`. */
  variant?: FootstepsVariant;
  /** Dominant dimension in px (height for wide/tall variants). */
  size?: number;
  /** Main footprint colour. */
  color?: string;
  /** Second footprint colour (primary / animated variants). */
  accent?: string;
  /** Accessible label. When omitted the motif is decorative (aria-hidden). */
  title?: string;
}

/** Aspect ratios so each variant scales from a single `size` number. */
const RATIO: Record<FootstepsVariant, { vb: string; w: number; h: number }> = {
  primary: { vb: "0 0 48 48", w: 1, h: 1 },
  pair: { vb: "0 0 48 48", w: 1, h: 1 },
  walk: { vb: "0 0 152 44", w: 152 / 44, h: 1 },
  mono: { vb: FOOTPRINT_VIEWBOX, w: 24 / 32, h: 1 },
  animated: { vb: "0 0 48 48", w: 1, h: 1 },
};

/**
 * FootstepsIcon
 * -------------
 * The five brand variations of the footsteps motif:
 *   1. primary  - the signature pair (forest + fresh green), stepped forward
 *   2. walk     - a horizontal walking trail of five prints
 *   3. mono     - a single minimal footprint in one colour
 *   4. animated - the pair with the branded walk-on animation language
 *   (the decorative tiled variation lives in FootstepsPattern below)
 */
export function FootstepsIcon({
  variant = "primary",
  size = 40,
  color,
  accent,
  title,
  className,
  style,
  ...rest
}: FootstepsIconProps) {
  const meta = RATIO[variant];
  const width = Math.round(size * meta.w);
  const height = Math.round(size * meta.h);
  const primary = color ?? "var(--ls-forest, #244C38)";
  const secondary = accent ?? "var(--ls-fresh, #65A66F)";

  const labelled = Boolean(title);
  const a11y = labelled
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const, focusable: "false" as const };

  return (
    <svg
      viewBox={meta.vb}
      width={width}
      height={height}
      className={className}
      style={style}
      {...a11y}
      {...rest}
    >
      {title ? <title>{title}</title> : null}

      {variant === "mono" ? (
        <FootprintShapes fill={color ?? "currentColor"} />
      ) : null}

      {variant === "primary" ? (
        <>
          <g transform="translate(3 2) scale(0.72)">
            <FootprintShapes fill={primary} />
          </g>
          <g transform="translate(24 19) scale(0.72)">
            <FootprintShapes fill={secondary} />
          </g>
        </>
      ) : null}

      {variant === "animated" ? (
        <>
          {/* ls-step-1 / ls-step-2 / ls-advance are defined in globals.css */}
          <g transform="translate(3 2) scale(0.72)">
            <g className="ls-step-1">
              <FootprintShapes fill={primary} />
            </g>
          </g>
          <g transform="translate(24 19) scale(0.72)">
            <g className="ls-step-2">
              <FootprintShapes fill={secondary} />
            </g>
          </g>
        </>
      ) : null}

      {variant === "walk" ? (
        <>
          {[0, 1, 2, 3, 4].map((i) => {
            const even = i % 2 === 0;
            const x = i * 30;
            const y = even ? 4 : 20;
            const rot = even ? -10 : 10;
            return (
              <g
                key={i}
                transform={`translate(${x} ${y}) rotate(${rot} 6 8) scale(0.5)`}
              >
                <FootprintShapes
                  fill={i === 4 ? secondary : primary}
                />
              </g>
            );
          })}
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------- Decoration */

interface FootstepsPatternProps {
  /** Repeat colour. */
  color?: string;
  /** Opacity of the tiled motif (0-1). */
  opacity?: number;
  /** Tile size in px. */
  size?: number;
  /** Pattern rotation in degrees. */
  rotate?: number;
  className?: string;
  style?: CSSProperties;
  /** Optional explicit pattern id (auto-derived from props when omitted). */
  id?: string;
}

/**
 * FootstepsPattern
 * ----------------
 * Variation 2 of the motif: a small, reusable decorative footprint pattern used
 * as a soft background texture (hero, section separators, empty states...).
 * Rendered as a real SVG `<pattern>` so it tiles perfectly at any size.
 */
export function FootstepsPattern({
  color = "#244C38",
  opacity = 0.06,
  size = 68,
  rotate = 20,
  className = "",
  style,
  id,
}: FootstepsPatternProps) {
  const safeId =
    id ?? `ls-fp-${color.replace(/[^a-z0-9]/gi, "")}-${size}`;
  const scale = (size / 48) * 0.42;

  return (
    <svg aria-hidden="true" className={className} style={style}>
      <defs>
        <pattern
          id={safeId}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${rotate})`}
        >
          <g
            fill={color}
            opacity={opacity}
            transform={`translate(${size * 0.12} ${size * 0.06}) scale(${scale})`}
          >
            <FootprintShapes fill={color} />
          </g>
          <g
            fill={color}
            opacity={opacity}
            transform={`translate(${size * 0.58} ${size * 0.52}) scale(${scale}) rotate(14 12 16)`}
          >
            <FootprintShapes fill={color} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${safeId})`} />
    </svg>
  );
}
