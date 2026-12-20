"use client";

import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { useSiteSettings } from "@/components/site-settings-provider";
import { Reveal } from "@/components/reveal";
import { OrganicShape } from "@/components/brand/organic";
import { FootstepsIcon } from "@/components/brand/footsteps";
import {
  buildWhatsappUrl,
  getMapEmbedUrl,
  getMapLinkUrl,
} from "@/lib/site-settings";

export function ContactSection() {
  const { t } = useI18n();
  const { settings } = useSiteSettings();
  const addressQuery = [settings.addressLine2, settings.addressLine3]
    .filter(Boolean)
    .join(", ") || settings.mapPlaceholderTitle;
  const mapEmbedSrc = getMapEmbedUrl(settings.mapUrl, addressQuery);
  const mapOpenHref = getMapLinkUrl(settings.mapUrl, addressQuery);

  const channels = [
    settings.phone
      ? {
          icon: "phone",
          titleKey: "pages.callTitle",
          value: settings.phone,
          href: `tel:${settings.phone.replace(/\s/g, "")}`,
          external: false,
        }
      : null,
    settings.whatsappNumber
      ? {
          icon: "whatsapp",
          titleKey: "pages.whatsappTitle",
          value: t("footer.whatsappCta"),
          href: buildWhatsappUrl(settings.whatsappNumber, settings.whatsappPretext),
          external: true,
        }
      : null,
    settings.email
      ? {
          icon: "mail",
          titleKey: "pages.emailTitle",
          value: settings.email,
          href: `mailto:${settings.email}`,
          external: false,
        }
      : null,
  ].filter(Boolean) as {
    icon: string;
    titleKey: string;
    value: string;
    href: string;
    external: boolean;
  }[];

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
                </span>
                <Icon
                  name="arrowRight"
                  size={18}
                  className="ml-auto shrink-0 text-forest/50"
                />
              </a>
            ))}

            {/* Hours */}
            {settings.hours.length > 0 ? (
              <div className="rounded-[28px] border border-sun-200 bg-sun-50 p-6 shadow-soft">
                <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-forest">
                  <Icon name="clock" size={20} className="text-sun-700" />
                  {t("pages.hoursTitle")}
                </h3>
                <dl className="mt-4 flex flex-col gap-2">
                  {settings.hours.map((row, idx) => (
                    <div
                      key={`${row.label}-${idx}`}
                      className="flex items-center justify-between gap-3 border-b border-forest/10 pb-2 text-xs last:border-0"
                    >
                      <dt className="font-semibold text-ink-soft">{row.label}</dt>
                      <dd className="font-bold text-forest">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </Reveal>

          {/* Address + map */}
          <Reveal delay={80} className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-forest/10 bg-white/85 p-6 shadow-soft backdrop-blur sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-forest">
                <Icon name="map" size={20} className="text-fresh-600" />
                {t("pages.visitTitle")}
              </h3>
              <address className="mt-4 not-italic text-sm leading-relaxed text-ink-soft">
                {settings.addressLine1 ? (
                  <span className="block font-bold text-forest">{settings.addressLine1}</span>
                ) : null}
                {settings.addressLine2 ? (
                  <>
                    {settings.addressLine2}
                    <br />
                  </>
                ) : null}
                {settings.addressLine3}
              </address>
              <p className="mt-4 text-xs leading-relaxed text-ink-faint">
                {t("pages.directionsBody")}
              </p>
            </div>

            {/* Embedded Google Map */}
            <div className="relative h-72 overflow-hidden rounded-[28px] border border-forest/15 bg-cream-100 shadow-soft">
              <iframe
                title={settings.mapPlaceholderTitle || "School location map"}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
              <a
                href={mapOpenHref}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-soft transition hover:bg-forest-800"
              >
                Open in Maps
                <Icon name="arrowRight" size={13} />
              </a>
            </div>

            {settings.tagline ? (
              <div className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white/70 p-3">
                <FootstepsIcon variant="primary" size={28} />
                <p className="text-[11px] font-semibold leading-snug text-ink-soft">
                  {settings.tagline}
                </p>
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
