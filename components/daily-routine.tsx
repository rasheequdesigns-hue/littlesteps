"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { localize, routine, safetyPoints } from "@/lib/content";
import { PlaceholderChip, SectionHeading, Stagger } from "@/components/ui";

export function DailyRoutine() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const step = routine[active];

  /** Arrow-key navigation for the timeline (WAI-ARIA tabs pattern). */
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = routine.length - 1;
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section
      id="routine"
      aria-labelledby="routine-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          id="routine-title"
          eyebrow={t("routine.eyebrow")}
          title={t("routine.title")}
          subtitle={t("routine.subtitle")}
        />

        {/* ------------------------------------------------- Interactive timeline */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Step list */}
          <div
            role="tablist"
            aria-label={t("routine.timelineLabel")}
            aria-orientation="vertical"
            className="relative flex flex-col gap-2"
          >
            {/* Vertical rail */}
            <span
              aria-hidden="true"
              className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-leaf-200 via-forest/20 to-leaf-200"
            />
            {routine.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabsRef.current[index] = el;
                  }}
                  id={`routine-tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`routine-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={onKeyDown}
                  onMouseEnter={() => setActive(index)}
                  className={`group relative flex w-full items-center gap-4 rounded-3xl border p-3 pr-4 text-left transition-all duration-300 sm:p-4 ${
                    selected
                      ? "border-leaf-200 bg-white shadow-card"
                      : "border-transparent bg-white/55 hover:border-forest/10 hover:bg-white/80"
                  }`}
                >
                  <span
                    className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 transition-all duration-300 ${
                      selected
                        ? "border-leaf-600 bg-leaf-600 text-white shadow-glow"
                        : "border-forest/10 bg-cream-100 text-forest group-hover:border-leaf-200"
                    }`}
                  >
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-[0.12em] ${
                        selected ? "text-leaf-700" : "text-ink-faint"
                      }`}
                    >
                      {localize(item.time, lang)}
                    </span>
                    <span
                      className={`truncate text-sm font-extrabold sm:text-[15px] ${
                        selected ? "text-forest" : "text-ink"
                      }`}
                    >
                      {localize(item.title, lang)}
                    </span>
                  </span>
                  <Icon
                    name="chevronDown"
                    size={18}
                    className={`shrink-0 -rotate-90 transition ${
                      selected ? "text-leaf-600" : "text-ink-faint/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div
              key={step.id}
              id={`routine-panel-${step.id}`}
              role="tabpanel"
              aria-labelledby={`routine-tab-${step.id}`}
              tabIndex={0}
              className="animate-fade-up overflow-hidden rounded-[32px] border border-forest/10 bg-white/85 shadow-card backdrop-blur"
            >
              <div className="relative flex items-center gap-4 bg-forest p-6 text-white sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-leaf-600/25 blur-2xl"
                />
                <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-sun-200">
                  <Icon name={step.icon} size={28} />
                </span>
                <div className="relative">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
                    {localize(step.time, lang)}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold leading-tight">
                    {localize(step.title, lang)}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-base leading-relaxed text-ink-soft text-pretty">
                  {localize(step.description, lang)}
                </p>

                {/* Progress rail */}
                <div className="mt-6 flex items-center gap-2">
                  {routine.map((item, i) => (
                    <span
                      key={item.id}
                      aria-hidden="true"
                      className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                        i <= active ? "bg-leaf-600" : "bg-forest/10"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs font-bold text-ink-faint">
                  {active + 1} / {routine.length}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-forest/10 pt-5">
                  <PlaceholderChip label={t("common.placeholder")} />
                  <p className="text-xs font-semibold text-ink-faint">
                    {t("routine.timesPlaceholder")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------ Safety & hygiene block */}
        <div className="mt-16 sm:mt-20">
          <SectionHeading
            eyebrow={t("routine.safetyEyebrow")}
            title={t("routine.safetyTitle")}
            subtitle={t("routine.safetySubtitle")}
            as="h3"
          />

          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {safetyPoints.map((point, index) => (
              <li key={point.id}>
                <Stagger index={index} className="h-full">
                  <div className="lift flex h-full flex-col gap-3 rounded-[26px] border border-forest/10 bg-white/80 p-5 shadow-soft backdrop-blur hover:border-leaf-200 hover:shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-50 text-leaf-800">
                      <Icon name={point.icon} size={21} />
                    </span>
                    <h4 className="text-sm font-extrabold text-forest">
                      {localize(point.title, lang)}
                    </h4>
                    <p className="text-xs leading-relaxed text-ink-soft">
                      {localize(point.description, lang)}
                    </p>
                  </div>
                </Stagger>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
