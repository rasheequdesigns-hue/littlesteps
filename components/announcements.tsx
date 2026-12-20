"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { useSiteSettings } from "@/components/site-settings-provider";
import { notices as defaultNotices, type NoticeCategory } from "@/lib/content";
import { fetchNotices, type StoredNotice } from "@/lib/data-store";
import { buildWhatsappUrl } from "@/lib/site-settings";
import { PlaceholderChip, SectionHeading, Stagger, buttonAccent } from "@/components/ui";

const categoryStyle: Record<NoticeCategory, string> = {
  admission: "border-forest/15 bg-forest/5 text-forest",
  event: "border-sun-200 bg-sun-50 text-sun-700",
  general: "border-forest/10 bg-cream-200 text-ink",
  academic: "border-leaf-200 bg-leaf-50 text-leaf-800",
};

const initialNotices: StoredNotice[] = defaultNotices.map((n) => ({
  id: n.id,
  title_en: n.title.en,
  title_ml: n.title.ml,
  body_en: n.body.en,
  body_ml: n.body.ml,
  category: n.category,
  icon: n.icon,
  date_label: n.date.en,
  meta_label: n.meta?.en || "",
  pinned: Boolean(n.pinned),
  isPlaceholder: n.isPlaceholder,
}));

export function Announcements() {
  const { t, lang } = useI18n();
  const { settings } = useSiteSettings();
  const [items, setItems] = useState<StoredNotice[]>(initialNotices);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const res = await fetchNotices();
      if (active) {
        setItems(res.items);
        setLoaded(true);
      }
    };
    load();
    window.addEventListener("ls-data-updated", load);
    return () => {
      active = false;
      window.removeEventListener("ls-data-updated", load);
    };
  }, []);

  return (
    <section
      id="notices"
      aria-labelledby="notices-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          id="notices-title"
          eyebrow={t("notices.eyebrow")}
          title={t("notices.title")}
          subtitle={t("notices.subtitle")}
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loaded && items.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-forest/20 bg-white/80 p-8 text-center md:col-span-2">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sage-50 text-forest">
                <Icon name="megaphone" size={22} />
              </span>
              <p className="mt-4 font-display text-lg font-extrabold text-forest">
                No announcements yet
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                New school updates published from the admin panel will appear here.
              </p>
            </div>
          ) : (
            items.map((notice, index) => {
              const isPinned = notice.pinned;
              const title = lang === "ml" ? notice.title_ml || notice.title_en : notice.title_en;
              const body = lang === "ml" ? notice.body_ml || notice.body_en : notice.body_en;
              return (
                <Stagger
                  key={notice.id}
                  index={index}
                  className={isPinned ? "md:col-span-2 lg:col-span-1" : ""}
                >
                  <article
                    aria-labelledby={`notice-${notice.id}`}
                    className={`lift flex h-full flex-col rounded-[28px] border p-6 shadow-soft backdrop-blur ${
                      isPinned
                        ? "border-forest/15 bg-white/90 shadow-card"
                        : "border-forest/10 bg-white/75"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${
                          categoryStyle[notice.category]
                        }`}
                      >
                        <Icon name={notice.icon} size={13} />
                        {t(`notices.category.${notice.category}`)}
                      </span>
                      {isPinned ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-forest px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-sun-200">
                          <Icon name="star" size={12} />
                          {t("notices.pinned")}
                        </span>
                      ) : null}
                    </div>

                    <h3
                      id={`notice-${notice.id}`}
                      className="mt-4 font-display text-lg font-extrabold leading-snug text-forest text-pretty"
                    >
                      {title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft text-pretty">
                      {body}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-forest/10 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-faint">
                        <Icon name="clock" size={14} />
                        {notice.date_label}
                      </span>
                      {notice.meta_label ? (
                        <span className="text-[11px] font-semibold text-ink-faint">
                          · {notice.meta_label}
                        </span>
                      ) : null}
                      {notice.isPlaceholder ? (
                        <PlaceholderChip label={t("common.placeholder")} className="ml-auto" />
                      ) : null}
                    </div>
                  </article>
                </Stagger>
              );
            })
          )}

          {/* CTA tile */}
          <Stagger index={items.length}>
            <article className="lift flex h-full flex-col justify-between rounded-[28px] bg-forest p-6 text-white shadow-card">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-sun-200">
                  <Icon name="megaphone" size={24} />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold leading-snug">
                  {t("notices.cta")}
                </h3>
              </div>
              <div className="mt-6">
                <a
                  href={buildWhatsappUrl(settings.whatsappNumber, settings.whatsappPretext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonAccent} w-full`}
                >
                  <Icon name="whatsapp" size={18} />
                  {t("notices.ctaButton")}
                </a>
                <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/70">
                  <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                  {t("notices.datesPlaceholder")}
                </p>
              </div>
            </article>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
