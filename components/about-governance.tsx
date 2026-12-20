"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { IconBubble, SectionHeading, Stagger } from "@/components/ui";

const valueCards = [
  { id: "safety", icon: "shield", accent: "forest" as const },
  { id: "kindness", icon: "heart", accent: "sun" as const },
  { id: "growth", icon: "sprout", accent: "leaf" as const },
  { id: "community", icon: "users", accent: "forest" as const },
];

const governancePillars = [
  { id: "pillar1", ownerKey: "pillar1Owner", icon: "book" },
  { id: "pillar2", ownerKey: "pillar2Owner", icon: "users" },
  { id: "pillar3", ownerKey: "pillar3Owner", icon: "heart" },
];

export function AboutGovernance() {
  const { t } = useI18n();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          id="about-title"
          eyebrow={t("about.eyebrow")}
          title={t("about.title")}
          subtitle={t("about.mission")}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Narrative */}
          <Reveal className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-forest/10 bg-white/75 p-6 shadow-soft backdrop-blur sm:p-8">
              <span className="eyebrow border-leaf-200 bg-leaf-50 text-forest-600">
                <Icon name="sparkles" size={13} />
                {t("about.missionLabel")}
              </span>
              <p className="mt-5 text-lg font-semibold leading-relaxed text-forest text-pretty">
                {t("about.body1")}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft text-pretty">
                {t("about.body2")}
              </p>

              {/* Values */}
              <div className="mt-7 border-t border-forest/10 pt-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-faint">
                  {t("about.valuesLabel")}
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {valueCards.map((value, i) => (
                    <li key={value.id}>
                      <Stagger index={i} className="h-full">
                        <div className="lift flex h-full items-start gap-3 rounded-3xl border border-forest/10 bg-cream-100 p-4 shadow-soft hover:border-leaf-200">
                          <IconBubble name={value.icon} accent={value.accent} size="sm" />
                          <div>
                            <p className="text-sm font-extrabold text-forest">
                              {t(`about.values.${value.id}`)}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
                              {t(`about.values.${value.id}Text`)}
                            </p>
                          </div>
                        </div>
                      </Stagger>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Mentorship + stewardship */}
          <div className="flex flex-col gap-5">
            <Reveal delay={80}>
              <article className="lift relative overflow-hidden rounded-[28px] bg-forest p-6 text-white shadow-card sm:p-7 hover:shadow-glow">
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-leaf-600/25 blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-sun-200">
                    <Icon name="star" size={24} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold">
                      {t("about.mentorshipTitle")}
                    </h3>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-sun-200">
                      {t("brand.state")} · {t("brand.place")}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/85">
                      {t("about.mentorshipBody")}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={140}>
              <article className="lift rounded-[28px] border border-forest/10 bg-white/80 p-6 shadow-soft backdrop-blur sm:p-7">
                <div className="flex items-start gap-4">
                  <IconBubble name="sprout" accent="leaf" />
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-forest">
                      {t("about.stewardshipTitle")}
                    </h3>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-leaf-700">
                      {t("brand.unit")}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {t("about.stewardshipBody")}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <article className="lift rounded-[28px] border border-sun-200 bg-sun-50 p-6 shadow-soft sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-sun-700 shadow-soft">
                    <Icon name="shield" size={24} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-forest">
                      {t("about.safetyTitle")}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {t("about.safetyBody")}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Governance framework strip */}
        <Reveal delay={120} className="mt-10">
          <div className="rounded-[28px] border border-forest/10 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-8">
            <h3 className="font-display text-lg font-extrabold text-forest">
              {t("about.governanceTitle")}
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {governancePillars.map((pillar, i) => (
                <Stagger key={pillar.id} index={i}>
                  <div className="lift flex h-full flex-col gap-3 rounded-3xl border border-forest/10 bg-cream-100 p-5 hover:border-forest/25">
                    <IconBubble name={pillar.icon} accent="forest" size="sm" />
                    <div>
                      <p className="text-sm font-extrabold text-forest">
                        {t(`about.${pillar.id}`)}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ink-faint">
                        {t(`about.${pillar.ownerKey}`)}
                      </p>
                    </div>
                  </div>
                </Stagger>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
