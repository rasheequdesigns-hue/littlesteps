"use client";

import { useI18n } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { OrganicShape } from "@/components/brand/organic";
import { FootstepsIcon } from "@/components/brand/footsteps";

/**
 * ============================================================================
 * Little Steps - PageHero
 * ============================================================================
 * The branded banner that opens every inner page (About, Learning, Activities,
 * Gallery, Admissions, Contact). It reuses the exact same ingredients as the
 * home hero - the footsteps motif, the organic shapes and the cream canvas - so
 * the identity is continuous from the first scroll.
 * ============================================================================
 */

interface PageHeroProps {
  /** Translation keys for the eyebrow, title and intro line. */
  eyebrowKey: string;
  titleKey: string;
  introKey: string;
}

export function PageHero({ eyebrowKey, titleKey, introKey }: PageHeroProps) {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden pt-[120px] pb-10 sm:pt-[136px] sm:pb-14">
      {/* Brand decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <OrganicShape
          shape="blob"
          fill="var(--ls-sage, #A8C5A0)"
          opacity={0.2}
          className="absolute -left-20 -top-6 h-64 w-64 animate-blob"
        />
        <OrganicShape
          shape="leaf"
          fill="var(--ls-fresh, #65A66F)"
          opacity={0.14}
          className="absolute -right-12 top-8 h-56 w-56"
          flip
        />
        <OrganicShape
          shape="drop"
          fill="var(--ls-sunshine, #FFD76A)"
          opacity={0.2}
          className="absolute right-1/4 top-2 h-20 w-20"
        />
      </div>

      <div className="section-shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow">
              <FootstepsIcon
                variant="mono"
                size={14}
                color="var(--ls-fresh, #65A66F)"
              />
              {t(eyebrowKey)}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.1] text-forest text-balance sm:text-5xl">
              {t(titleKey)}
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft text-pretty sm:text-lg">
              {t(introKey)}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <FootstepsIcon
              variant="walk"
              size={34}
              color="var(--ls-sage, #A8C5A0)"
              accent="var(--ls-fresh, #65A66F)"
              className="mt-8 opacity-80"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
