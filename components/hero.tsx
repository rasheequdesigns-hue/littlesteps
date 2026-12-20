"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { buttonAccent, buttonGhost } from "@/components/ui";
import { FootstepsIcon } from "@/components/brand/footsteps";
import { OrganicShape } from "@/components/brand/organic";
import { heroStats } from "@/lib/content";

const heroImage =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=" +
  encodeURIComponent(
    "Warm soft flat illustration of happy pre-primary children aged 3 to 5 playing and learning with a friendly female teacher in a bright airy classroom, wooden blocks, picture books and a plant, emerald green and sunny amber palette on a warm cream background, no text"
  ) +
  "&image_size=portrait_4_3";

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-[112px] pb-16 sm:pt-[128px] lg:pb-24"
    >
      {/* Decorative background — calm 60-30-10 Cream / Forest / Sunshine */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots opacity-55" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-sage-100/80 blur-3xl" />
        <div className="absolute -right-16 top-32 h-80 w-80 rounded-full bg-sun-100/70 blur-3xl" />
        <OrganicShape
          shape="blob"
          fill="var(--ls-sage, #A8C5A0)"
          opacity={0.22}
          className="absolute -left-16 top-24 h-64 w-64 animate-blob"
        />
        <OrganicShape
          shape="leaf"
          fill="var(--ls-fresh, #65A66F)"
          opacity={0.14}
          className="absolute -right-10 bottom-24 h-56 w-56"
          flip
        />
        <OrganicShape
          shape="drop"
          fill="var(--ls-sunshine, #FFD76A)"
          opacity={0.2}
          className="absolute right-1/3 top-14 h-20 w-20"
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cream-200/70" />
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* ------------------------------------------------------ Copy column */}
        <div className="flex flex-col items-start">
          <Reveal>
            <span className="eyebrow">
              <Icon name="sparkles" size={13} />
              {t("hero.badge")}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.08] text-forest text-balance sm:text-5xl lg:text-[3.4rem]"
            >
              {t("hero.title")}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft text-pretty sm:text-lg">
              {t("hero.subtitle")}
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={200}>
            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#admissions" className={`${buttonAccent} w-full sm:w-auto`}>
                {t("hero.ctaPrimary")}
                <Icon name="arrowRight" size={17} />
              </a>
              <a href="#programs" className={`${buttonGhost} w-full sm:w-auto`}>
                {t("hero.ctaSecondary")}
              </a>
            </div>
          </Reveal>

          {/* Trust pill */}
          <Reveal delay={260}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-forest/10 bg-white/80 py-2 pl-2 pr-4 shadow-soft backdrop-blur">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-100 text-leaf-800">
                  <Icon name="heart" size={19} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[13px] font-extrabold text-forest">
                    {t("hero.trustBadgeTitle")}
                  </span>
                  <span className="text-[11px] font-semibold text-ink-faint">
                    {t("hero.ageBadge")}
                  </span>
                </span>
              </div>
              <span className="text-xs font-bold text-ink-faint">
                {t("hero.trustTrusted")}
              </span>
            </div>
          </Reveal>

          {/* Quick stats */}
          <Reveal delay={320}>
            <dl className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 border-t border-forest/10 pt-6">
              {heroStats.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <dt className="sr-only">{t(stat.labelKey)}</dt>
                  <dd className="font-display text-2xl font-extrabold text-forest sm:text-3xl">
                    {stat.value}
                  </dd>
                  <span className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-faint">
                    {t(stat.labelKey)}
                  </span>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* ----------------------------------------------------- Visual column */}
        <Reveal delay={180} className="relative">
          <div className="relative mx-auto max-w-[520px]">
            {/* Image frame */}
            <div
              suppressHydrationWarning
              className="relative overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-sage-50 via-cream to-sun-50 shadow-card"
            >
              <img
                src={heroImage}
                alt={t("hero.imageAlt")}
                width={1024}
                height={768}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
              {/* Warm gradient wash keeps the image on-brand */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/22 via-transparent to-sun/10"
              />
            </div>

            {/* Floating trust badge */}
            <div className="animate-float absolute -left-3 bottom-14 max-w-[230px] rounded-3xl border border-white/70 bg-white/90 p-4 shadow-card backdrop-blur sm:-left-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sun-100 text-sun-700">
                  <Icon name="shield" size={20} />
                </span>
                <div>
                  <p className="text-[13px] font-extrabold leading-snug text-forest">
                    {t("hero.trustBadgeTitle")}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                    {t("hero.trustBadgeBody")}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating admissions pill */}
            <div className="animate-float-slow absolute -right-2 top-6 flex items-center gap-2 rounded-full border border-white/70 bg-forest px-4 py-2.5 text-white shadow-card sm:-right-5">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sun" />
              </span>
              <span className="text-xs font-extrabold">{t("hero.floatingNote")}</span>
            </div>

            {/* Governance credit card */}
            <div className="mt-5 flex items-center gap-3 rounded-3xl border border-forest/10 bg-white/80 p-4 shadow-soft backdrop-blur">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest">
                <Icon name="users" size={20} />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-extrabold text-forest">
                  {t("brand.unit")}
                </p>
                <p className="text-[11px] font-semibold text-ink-faint">
                  {t("brand.state")} · {t("brand.place")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Signature footsteps trail */}
      <FootstepsIcon
        variant="walk"
        size={40}
        color="var(--ls-sage, #A8C5A0)"
        accent="var(--ls-fresh, #65A66F)"
        className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 opacity-70 lg:block"
      />
    </section>
  );
}
