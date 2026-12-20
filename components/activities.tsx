"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { activities, localize } from "@/lib/content";
import { OrganicShape } from "@/components/brand/organic";
import { Reveal } from "@/components/reveal";

/**
 * Strictly 3-colour 60-30-10 icon rhythm:
 * Forest Green, Sage/Fresh Green tint, and Sunshine Gold accent.
 */
const iconTones = [
  "bg-sage-50 text-forest",
  "bg-fresh-50 text-fresh-700",
  "bg-sun-50 text-sun-700",
] as const;

export function Activities() {
  const { lang } = useI18n();

  return (
    <section
      id="activities"
      aria-label="Activities and celebrations"
      className="relative scroll-mt-24 pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      {/* Soft banded background + organic decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-cream-200/70 via-cream/0 to-cream-200/50" />
        <OrganicShape
          shape="pebble"
          fill="var(--ls-sage, #A8C5A0)"
          opacity={0.18}
          className="absolute -right-24 top-24 h-72 w-72"
        />
      </div>

      <div className="section-shell">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index, 6) * 70} className="h-full">
              <article className="lift group flex h-full flex-col rounded-[28px] border border-forest/10 bg-white/90 p-6 shadow-soft backdrop-blur hover:border-sage-200 hover:shadow-card">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${iconTones[index % iconTones.length]}`}
                >
                  <Icon name={item.icon} size={24} />
                </span>
                <h2 className="mt-5 font-display text-xl font-extrabold text-forest">
                  {localize(item.title, lang)}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft text-pretty">
                  {localize(item.description, lang)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
