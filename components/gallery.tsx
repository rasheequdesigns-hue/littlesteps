"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import {
  galleryItems as defaultGalleryItems,
  type GalleryCategory,
} from "@/lib/content";
import { fetchGallery, type StoredGalleryItem } from "@/lib/data-store";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";

type Filter = "all" | GalleryCategory;

const filters: Filter[] = ["all", "classrooms", "play", "activities", "events"];

const filterIcon: Record<Filter, string> = {
  all: "sparkles",
  classrooms: "book",
  play: "ball",
  activities: "palette",
  events: "star",
};

/** Bento-style spans so the grid reads like a scrapbook, not a plain table. */
const layout: Record<string, string> = {
  g1: "col-span-2 row-span-2",
  g4: "col-span-2",
  g7: "col-span-2",
};

const initialGallery: StoredGalleryItem[] = defaultGalleryItems.map((g) => ({
  id: g.id,
  src: g.src,
  alt_en: g.alt.en,
  alt_ml: g.alt.ml,
  caption_en: g.caption.en,
  caption_ml: g.caption.ml,
  category: g.category,
  isPlaceholder: true,
}));

export function Gallery() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [items, setItems] = useState<StoredGalleryItem[]>(initialGallery);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const res = await fetchGallery();
      if (active) setItems(res.items);
    };
    load();
    window.addEventListener("ls-data-updated", load);
    return () => {
      active = false;
      window.removeEventListener("ls-data-updated", load);
    };
  }, []);

  const visible = useMemo(
    () =>
      filter === "all"
        ? items
        : items.filter((item) => item.category === filter),
    [filter, items]
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-cream-200/70 via-cream/0 to-cream-200/50"
      />

      <div className="section-shell">
        <SectionHeading
          id="gallery-title"
          eyebrow={t("gallery.eyebrow")}
          title={t("gallery.title")}
          subtitle={t("gallery.subtitle")}
        />

        {/* Filter chips */}
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <span className="sr-only">{t("gallery.filterLabel")}</span>
          <div
            role="group"
            aria-label={t("a11y.galleryFilter")}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {filters.map((key) => {
              const isActive = filter === key;
              const label = key === "all" ? t("gallery.all") : t(`gallery.categories.${key}`);
              const count =
                key === "all"
                  ? items.length
                  : items.filter((i) => i.category === key).length;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? "border-forest bg-forest text-white shadow-soft"
                      : "border-forest/[0.12] bg-white/70 text-ink-soft hover:border-leaf-200 hover:text-forest"
                  }`}
                >
                  <Icon name={filterIcon[key]} size={16} />
                  {label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      isActive ? "bg-white/20 text-white" : "bg-forest/5 text-ink-faint"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="mt-12 rounded-[28px] border border-dashed border-forest/20 bg-white/80 p-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sage-50 text-forest">
              <Icon name="camera" size={22} />
            </span>
            <p className="mt-4 font-display text-lg font-extrabold text-forest">
              {t("gallery.empty")}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Photos uploaded from the admin panel will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[180px] lg:grid-cols-4">
            {visible.map((item, index) => {
              const alt = lang === "ml" ? item.alt_ml || item.alt_en : item.alt_en;
              const caption =
                lang === "ml" ? item.caption_ml || item.caption_en : item.caption_en;
              return (
                <Reveal
                  key={item.id}
                  delay={Math.min(index, 6) * 60}
                  className={`${layout[item.id] ?? ""} h-full min-h-0`}
                >
                  <figure
                    suppressHydrationWarning
                    className="group relative h-full w-full overflow-hidden rounded-[24px] border border-white/70 bg-cream-200 shadow-soft transition-shadow duration-300 hover:shadow-card"
                  >
                    <img
                      src={item.src}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Readability scrim + caption */}
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-forest/85 via-forest/35 to-transparent p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[11px] font-extrabold text-white">
                        {caption}
                      </span>
                    </figcaption>

                    {item.isPlaceholder ? (
                      <span
                        title={t("gallery.uploadHint")}
                        className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-ink-soft backdrop-blur"
                      >
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sun-500" />
                        {t("gallery.placeholderFrame")}
                      </span>
                    ) : null}
                  </figure>
                </Reveal>
              );
            })}
          </div>
        )}

        <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <p className="flex items-center gap-2 text-center text-xs font-semibold text-ink-faint">
            <Icon name="camera" size={15} className="text-leaf-600" />
            {t("gallery.uploadHint")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
