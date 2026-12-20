import type { Config } from "tailwindcss";
import {
  backgroundImages,
  boxShadows,
  colors,
  easing,
} from "./lib/theme";

/**
 * Little Steps - Tailwind design tokens.
 *
 * The palette is imported from lib/theme.ts (the single source of truth), so
 * the official brand colours are defined in exactly one place. `leaf` and
 * `sunshine` are kept as aliases of `fresh` and `sun` so earlier utilities keep
 * resolving while new code uses the official token names.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ...colors,
        /* Official-token aliases */
        sunshine: colors.sun,
        leaf: colors.fresh,
      },
      fontFamily: {
        /* Friendly rounded display headings + the Little Steps wordmark (Latin) */
        display: [
          '"Baloo 2"',
          '"Anek Malayalam"',
          "ui-rounded",
          "system-ui",
          "sans-serif",
        ],
        /*
         * Clean legible body text. Nunito covers Latin; for Malayalam glyphs
         * the stack falls through to "Anek Malayalam" - the modern, versatile
         * Malayalam variable face.
         */
        sans: [
          "Nunito",
          '"Anek Malayalam"',
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        "4xl": "1.75rem",
        "5xl": "2.25rem",
        "6xl": "2.75rem",
      },
      boxShadow: boxShadows,
      backgroundImage: backgroundImages,
      transitionTimingFunction: {
        smooth: easing.smooth,
        soft: easing.soft,
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(3deg)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        /* Organic blob gently morphs its border-radius */
        blobMorph: {
          "0%, 100%": { borderRadius: "42% 58% 63% 37% / 45% 42% 58% 55%" },
          "50%": { borderRadius: "58% 42% 40% 60% / 55% 58% 42% 45%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.2, 0.7, 0.3, 1) both",
        "pulse-ring": "pulseRing 2.4s cubic-bezier(0.2, 0.7, 0.3, 1) infinite",
        marquee: "marquee 32s linear infinite",
        blob: "blobMorph 16s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
