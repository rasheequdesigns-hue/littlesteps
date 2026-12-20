"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { OrganicShape } from "@/components/brand/organic";
import { FootstepsIcon } from "@/components/brand/footsteps";
import {
  PHONE_IS_PLACEHOLDER,
  SCHOOL_EMAIL,
  SCHOOL_PHONE,
  WHATSAPP_IS_PLACEHOLDER,
  whatsappLink,
} from "@/lib/site";

const hoursRows = [
  { labelKey: "footer.hours1", valueKey: "footer.hours1Value" },
  { labelKey: "footer.hours2", valueKey: "footer.hours2Value" },
  { labelKey: "footer.hours3", valueKey: "footer.hours3Value" },
];

/**
 * ContactSection
 * --------------
 * The Contact page body: the three ways to reach the office, the visiting
 * hours, the address and a responsive map placeholder - all wrapped in the
 * brand's organic shapes and footsteps motif.
 */
export function ContactSection() {
  const { t } = useI18n();

  const channels = [
    {
      icon: "phone",
      titleKey: "pages.callTitle",
      value: SCHOOL_PHONE,
      href: `tel:${SCHOOL_PHONE.replace(/\s/g, "")}`,
      placeholder: PHONE_IS_PLACEHOLDER,
    },
    {
      icon: "whatsapp",
      titleKey: "pages.whatsappTitle",
      value: t("footer.whatsappCta"),
      href: whatsappLink(t("footer.whatsappPretext")),
      placeholder: WHATSAPP_IS_PLACEHOLDER,
      external: true,
    },
    {
      icon: "mail",
      titleKey: "pages.emailTitle",
      value: SCHOOL_EMAIL,
      href: `mailto:${SCHOOL_EMAIL}`,
      placeholder: false,
    },
  ];

  return (
    <section
      id="contact"
      aria-label={t("pages.contactTitle")}
      className="relative scroll-mt-24 pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <OrganicShape
          shape="blob"
          fill="var(--ls-fresh, #65A66F)"
          opacity={0.12}
          className="absolute -left-24 bottom-10 h-72 w-72 animate-blob"
        />
      </div>

      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Contact channels */}
          <Reveal className="flex flex-col gap-4">
            {channels.map((channel) => (
              <a
                key={channel.icon}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="lift flex items-center gap-4 rounded-[28px] border border-forest/10 bg-white/85 p-5 shadow-soft backdrop-blur hover:border-fresh-200 hover:shadow-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-white">
                  <Icon name={channel.icon} size={22} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-faint">
                    {t(channel.titleKey)}
                  </span>
                  <span className="block truncate text-sm font-bold text-forest">
                    {channel.value}
                  </span>
                  {channel.placeholder ? (
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-dashed border-sun-600/60 bg-sun-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sun-700">
                      {t("common.placeholder")}
                    </span>
                  ) : null}
                </span>
                <Icon
                  name="arrowRight"
                  size={18}
                  className="ml-auto shrink-0 text-forest/50"
                />
              </a>
            ))}

            {/* Hours */}
            <div className="rounded-[28px] border border-sun-200 bg-sun-50 p-6 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-forest">
                <Icon name="clock" size={20} className="text-sun-700" />
                {t("pages.hoursTitle")}
              </h3>
              <dl className="mt-4 flex flex-col gap-2">
                {hoursRows.map((row) => (
                  <div
                    key={row.labelKey}
                    className="flex items-center justify-between gap-3 border-b border-forest/10 pb-2 text-xs last:border-0"
                  >
                    <dt className="font-semibold text-ink-soft">{t(row.labelKey)}</dt>
                    <dd className="font-bold text-forest">{t(row.valueKey)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Address + map */}
          <Reveal delay={80} className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-forest/10 bg-white/85 p-6 shadow-soft backdrop-blur sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-forest">
                <Icon name="map" size={20} className="text-fresh-600" />
                {t("pages.visitTitle")}
              </h3>
              <address className="mt-4 not-italic text-sm leading-relaxed text-ink-soft">
                <span className="block font-bold text-forest">{t("footer.address")}</span>
                {t("footer.addressLine2")}
                <br />
                {t("footer.addressLine3")}
              </address>
              <p className="mt-4 text-xs leading-relaxed text-ink-faint">
                {t("pages.directionsBody")}
              </p>
            </div>

            {/* Map placeholder frame */}
            <div className="relative h-64 overflow-hidden rounded-[28px] border border-forest/10 bg-cream-100 shadow-soft">
              <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50" />
              <div
                aria-hidden="true"
                className="absolute -left-8 top-8 h-28 w-28 rounded-full bg-fresh-600/20 blur-2xl"
              />
              <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-forest/10" />
              <div aria-hidden="true" className="absolute inset-y-0 left-1/3 w-px bg-forest/10" />
              <div className="relative flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-sun">
                  <Icon name="map" size={24} />
                </span>
                <p className="text-sm font-extrabold text-forest">{t("footer.mapPlaceholder")}</p>
                <p className="max-w-xs text-[11px] leading-relaxed text-ink-faint">
                  {t("footer.mapNote")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white/70 p-3">
              <FootstepsIcon variant="primary" size={28} />
              <p className="text-[11px] font-semibold leading-snug text-ink-soft">
                {t("brand.tagline")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
