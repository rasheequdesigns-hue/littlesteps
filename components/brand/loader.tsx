import { FootprintShapes } from "@/components/brand/footsteps";
import { brand } from "@/lib/theme";

/**
 * ============================================================================
 * Little Steps - Branded footsteps loading experience
 * ============================================================================
 * An original loading animation where two little footprints "walk in": the first
 * footprint scales and fades in, the second appears slightly ahead, both drift
 * gently forward, then the LITTLE STEPS wordmark and the tagline fade up, and
 * the whole thing hands off to the page.
 *
 * Design guarantees
 *   - Lightweight: pure CSS keyframes + inline SVG (no images, no JS timers).
 *   - Fast: the sequence settles in ~1.4s and never delays the page.
 *   - Non-blocking: the overlay ignores pointer events and auto-dismisses with
 *     CSS alone, so the site can never be trapped behind the loader even if
 *     JavaScript fails entirely.
 *   - Respects `prefers-reduced-motion` (see the media query in globals.css).
 * ============================================================================
 */

/** The animated footprints + wordmark + tagline, without any positioning. */
export function BrandedLoader({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Footprints walk in */}
      <svg
        viewBox="0 0 48 48"
        width={74}
        height={74}
        aria-hidden="true"
        focusable="false"
        className="ls-advance"
      >
        <g transform="translate(3 2) scale(0.72)">
          <g className="ls-step-1">
            <FootprintShapes fill="var(--ls-forest, #244C38)" />
          </g>
        </g>
        <g transform="translate(24 19) scale(0.72)">
          <g className="ls-step-2">
            <FootprintShapes fill="var(--ls-fresh, #65A66F)" />
          </g>
        </g>
      </svg>

      {/* Wordmark */}
      <div className="ls-fade-1 mt-5 flex flex-col items-center text-center">
        <span
          className="font-display text-lg font-extrabold uppercase leading-none text-forest"
          style={{ letterSpacing: "0.16em" }}
        >
          {brand.wordmark}
        </span>
        {/* Tagline */}
        <span
          className="ls-fade-2 mt-2 text-[10px] font-bold uppercase text-fresh-600"
          style={{ letterSpacing: "0.26em" }}
        >
          {brand.tagline}
        </span>
      </div>
    </div>
  );
}

/**
 * BootLoader
 * ----------
 * The first-visit overlay. Rendered once in the root layout. It is decorative
 * only (`pointer-events: none`, `aria-hidden`) and disappears via CSS after
 * ~1.45s. Repeat visits skip it through the `.ls-seen` class on <html>.
 */
export function BootLoader() {
  return (
    <div className="ls-boot-overlay" aria-hidden="true">
      <BrandedLoader />
    </div>
  );
}

/**
 * RouteLoader
 * -----------
 * The fallback shown by route-level `loading.tsx` files during navigation.
 * Same visual language as the boot loader, centred in the viewport.
 */
export function RouteLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6 py-20">
      <BrandedLoader />
    </div>
  );
}
