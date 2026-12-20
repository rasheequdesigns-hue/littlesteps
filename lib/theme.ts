/**
 * ============================================================================
 * Little Steps - Centralized Brand Theme (Classic 3-Colour 60-30-10 System)
 * ============================================================================
 * Single source of truth for the Little Steps visual identity. Every colour,
 * shadow, gradient and animation token used across the website and the admin
 * dashboard is defined here.
 *
 * 60-30-10 COLOUR RULE (Strictly 3 Brand Colours)
 *   60%  DOMINANT    Warm Cream      #FFF9F0   (calm, airy canvas & whitespace)
 *   30%  SECONDARY   Forest Green    #244C38   (structure, headings, footer, CTAs)
 *                    + tonal tints of the same green family (#A8C5A0 / #65A66F)
 *   10%  ACCENT      Sunshine Gold   #FFD76A   (sparingly for highlights & badges)
 *
 * Neutrals: Pure White (#FFFFFF) for elevated cards & Dark Ink (#25352C) for copy.
 * Every text/background pairing meets WCAG AA/AAA contrast.
 * ============================================================================
 */

/* ----------------------------------------------------------- Brand identity */

export const brand = {
  name: "Little Steps",
  wordmark: "LITTLE STEPS",
  fullName: "Little Steps Pre-Primary School",
  tagline: "Big Dreams Begin Here.",
  taglineLong: "Trend Islamic Preschool · Puliyattukulam",
  unit: "SKSSF Puliyattukulam Unit",
  state: "SKSSF Trend State Committee",
  place: "Malappuram, Kerala",
} as const;

/* ------------------------------------------------------------- Core colours */

/** The 3 core brand colours (60% Cream, 30% Forest Green, 10% Sunshine Gold). */
export const palette = {
  cream: "#FFF9F0", // 60% Dominant canvas
  forest: "#244C38", // 30% Primary structural colour
  sage: "#A8C5A0", // Tonal tint of Forest Green
  fresh: "#65A66F", // Tonal mid-green of Forest Green
  sunshine: "#FFD76A", // 10% Warm accent
  peach: "#FFF2D4", // Soft warm cream-gold tint (mapped for compatibility)
  white: "#FFFFFF", // Neutral elevated surface
  ink: "#25352C", // Neutral dark text
} as const;

export type PaletteName = keyof typeof palette;

/* -------------------------------------------------------- Extended scales ---
 * Tonal tints and shades strictly within the 3-colour system so hover, focus,
 * borders, and soft fills stay serene, cohesive, and balanced.
 */

export const colors = {
  /** 60% — Warm cream canvas and soft neutral surfaces. */
  cream: {
    DEFAULT: "#FFF9F0",
    50: "#FFFDF7",
    100: "#FFF9F0",
    200: "#F7EFE2",
    300: "#EFE3D2",
    400: "#E4D5BF",
  },
  /** 30% — Forest green (trust, headings, primary buttons, footer). */
  forest: {
    DEFAULT: "#244C38",
    ink: "#183325",
    600: "#2E5A44",
    700: "#244C38",
    800: "#1C3D2C",
    900: "#142C20",
  },
  /** Tonal light tints of Forest Green (calm fills, borders, subtle shapes). */
  sage: {
    DEFAULT: "#A8C5A0",
    50: "#F2F7F0",
    100: "#E4EFDF",
    200: "#C9DCC2",
    300: "#A8C5A0",
    400: "#8FB887",
    500: "#7AA972",
    600: "#5F8A56",
  },
  /** Tonal mid-green of Forest Green (interactive hover & secondary CTAs). */
  fresh: {
    DEFAULT: "#65A66F",
    50: "#F0F7F1",
    100: "#DEEEDF",
    200: "#C2DEC4",
    300: "#A6CEA9",
    500: "#65A66F",
    600: "#4E8F5A",
    700: "#3D7348",
    800: "#2E5A38",
  },
  /** 10% — Sunshine gold accent (badges, highlights, subtle warmth). */
  sun: {
    DEFAULT: "#FFD76A",
    50: "#FFFAEC",
    100: "#FFF2D4",
    200: "#FFE9AE",
    300: "#FFE08A",
    500: "#FFD76A",
    600: "#D9A93C",
    700: "#8A5A12",
  },
  /** Kept as a soft neutral alias to Cream/Sunshine so no 4th colour sneaks in. */
  peach: {
    DEFAULT: "#FFE9AE",
    50: "#FFFAEC",
    100: "#FFF2D4",
    200: "#FFE9AE",
    300: "#FFE08A",
    400: "#FFD76A",
    500: "#D9A93C",
    600: "#8A5A12",
  },
  /** Neutral dark text derived from Forest Green for seamless harmony. */
  ink: {
    DEFAULT: "#25352C",
    strong: "#182420",
    soft: "#45544B",
    faint: "#5F6E64",
  },
} as const;

/* ------------------------------------------------------------ Semantic map */

export const semanticTokens = {
  background: palette.cream,
  backgroundAlt: colors.cream[200],
  surface: palette.white,
  surfaceMuted: colors.cream[100],
  text: palette.ink,
  textMuted: colors.ink.soft,
  textFaint: colors.ink.faint,
  textOnDark: palette.white,
  border: "rgba(36, 76, 56, 0.12)",
  borderStrong: "rgba(36, 76, 56, 0.28)",
  focusRing: palette.forest,
  btnPrimaryBg: palette.forest,
  btnPrimaryFg: palette.white,
  btnPrimaryHover: colors.forest[800],
  btnAccentBg: colors.fresh[600],
  btnAccentFg: palette.white,
  btnAccentHover: colors.fresh[700],
  btnSunBg: palette.sunshine,
  btnSunFg: palette.ink,
  linkColor: colors.fresh[700],
} as const;

/* ---------------------------------------------------------------- Shadows */

export const boxShadows = {
  soft: "0 1px 2px rgba(36,76,56,0.05), 0 10px 26px -14px rgba(36,76,56,0.20)",
  card: "0 1px 3px rgba(36,76,56,0.06), 0 20px 44px -22px rgba(36,76,56,0.26)",
  glow: "0 18px 40px -18px rgba(36,76,56,0.35)",
  sun: "0 18px 38px -18px rgba(255,215,106,0.55)",
  peach: "0 18px 38px -18px rgba(255,215,106,0.45)",
  sage: "0 18px 38px -18px rgba(168,197,160,0.55)",
} as const;

/* -------------------------------------------------------------- Gradients */

export const backgroundImages = {
  "forest-grad": "linear-gradient(135deg, #244C38 0%, #2E5A44 55%, #3D7348 100%)",
  "cream-grad": "linear-gradient(180deg, #FFF9F0 0%, #F7EFE2 100%)",
  "sunshine-grad": "linear-gradient(135deg, #FFE9AE 0%, #FFD76A 100%)",
  "fresh-grad": "linear-gradient(135deg, #65A66F 0%, #A8C5A0 100%)",
  "sage-grad": "linear-gradient(135deg, #E4EFDF 0%, #FFF9F0 100%)",
} as const;

/* -------------------------------------------------------- Animation tokens */

export const easing = {
  smooth: "cubic-bezier(0.2, 0.7, 0.3, 1)",
  soft: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

/* -------------------------------------------------- Organic shape presets */

export const organicShapes = {
  blob: "42% 58% 63% 37% / 45% 42% 58% 55%",
  pebble: "58% 42% 52% 48% / 46% 58% 42% 54%",
  leaf: "0 100% 0 100%",
  arch: "999px 999px 32px 32px",
  squircle: "30%",
  wave: "58% 42% 45% 55% / 42% 52% 48% 58%",
  drop: "50% 50% 50% 50% / 62% 62% 38% 38%",
} as const;

export type OrganicShapeName = keyof typeof organicShapes;

/** Style object for inline use: `style={organicRadius("blob")}`. */
export const organicRadius = (shape: OrganicShapeName) => ({
  borderRadius: organicShapes[shape],
});
