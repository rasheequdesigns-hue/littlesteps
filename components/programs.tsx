"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { localize, programs, type ProgramBadge } from "@/lib/content";
import { IconBubble, PlaceholderChip, SectionHeading, Stagger } from "@/components/ui";

const badgeStyles: Record<ProgramBadge, string> = {
  core: "border-forest/15 bg-forest/5 text-forest",
  foundation: "border-sun-200 bg-sun-50 text-sun-700",
  enrichment: "border-leaf-200 bg-leaf-50 text-leaf-800",
};

const badgeKey: Record<ProgramBadge, string> = {
  core: "programs.badgeCore",
  foundation: "programs.badgeFoundation",
  enrichment: "programs.badgeEnrichment",
};

export function Programs() {
  const { t, lang } = useI18n();

  return (
    <section
      id="programs"
      aria-labelledby="programs-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Soft banded background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-cream-200/80 via-cream/0 to-cream-200/60"
      />

      <div className="section-shell">
        <SectionHeading
          id="programs-title"
          eyebrow={t("programs.eyebrow")}
          title={t("programs.title")}
          subtitle={t("programs.subtitle")}
        />

        {/* Bento grid: 1 col mobile -> 2 col small -> 4 col desktop */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => (
            <Stagger key={program.id} index={index} className={`${program.span} h-full`}>
              <article
                aria-labelledby={`program-${program.id}`}
                className="lift group flex h-full flex-col rounded-[28px] border border-forest/10 bg-white/90 p-6 shadow-soft backdrop-blur hover:border-leaf-200 hover:shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <IconBubble name={program.icon} accent={program.accent} size="lg" />
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${
                      badgeStyles[program.badge]
                    }`}
                  >
                    {t(badgeKey[program.badge])}
                  </span>
                </div>

                <h3
                  id={`program-${program.id}`}
                  className="mt-5 font-display text-xl font-extrabold text-forest"
                >
                  {localize(program.title, lang)}
                </h3>

                <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wide text-leaf-700">
                  {t("programs.ageLabel")}: {localize(program.age, lang)}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft text-pretty">
                  {localize(program.description, lang)}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-forest/10 pt-4">
                  <Icon name="check" size={15} className="text-leaf-600" />
                  <span className="text-xs font-bold text-forest">
                    {localize(program.focus, lang)}
                  </span>
                </div>
              </article>
            </Stagger>
          ))}
        </div>

        {/* Editable-content disclaimer */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center">
          <PlaceholderChip label={t("common.placeholder")} />
          <p className="text-xs font-semibold text-ink-faint">{t("programs.note")}</p>
        </div>
      </div>
    </section>
  );
}
