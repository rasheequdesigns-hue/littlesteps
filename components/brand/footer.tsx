"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { useSiteSettings } from "@/components/site-settings-provider";
import { BackToTop } from "@/components/ui";
import { FootstepsIcon, FootstepsPattern } from "@/components/brand/footsteps";
import { OrganicShape } from "@/components/brand/organic";
import {
  buildWhatsappUrl,
  getMapEmbedUrl,
  getMapLinkUrl,
} from "@/lib/site-settings";

export function BrandFooter() {
  const { t } = useI18n();
  const { settings } = useSiteSettings();

  const waHref = buildWhatsappUrl(settings.whatsappNumber, settings.whatsappPretext);
  const addressQuery = [settings.addressLine2, settings.addressLine3]
    .filter(Boolean)
    .join(", ") || settings.mapPlaceholderTitle;
  const mapEmbedSrc = getMapEmbedUrl(settings.mapUrl, addressQuery);
  const mapOpenHref = getMapLinkUrl(settings.mapUrl, addressQuery);

  return (
    <footer id="site-footer" className="relative overflow-hidden bg-forest text-white">
      {/* Brand texture + organic shapes */}
      <FootstepsPattern
        color="#FFF9F0"
        opacity={0.05}
        size={92}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <OrganicShape
          shape="blob"
          fill="var(--ls-sage, #A8C5A0)"
          opacity={0.12}
          className="absolute -left-24 -top-24 h-80 w-80"
        />
        <OrganicShape
          shape="drop"
          fill="var(--ls-fresh, #65A66F)"
          opacity={0.16}
          className="absolute -bottom-32 -right-20 h-96 w-96"
        />
      </div>

      {/* ------------------------------------------------------------ Main grid */}
      <div className="section-shell relative grid gap-10 py-14 lg:grid-cols-[1.1fr_0.7fr_0.9fr] lg:gap-12 lg:py-16">
        {/* Brand + address + map */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-card transition hover:scale-[1.02]"
            aria-label={settings.brandFullName}
          >
            <Image
              src="/logo.png"
              alt={settings.brandFullName}
              width={200}
              height={47}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <h3 className="mt-7 text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
            {t("footer.visitTitle")}
          </h3>
          <address className="mt-3 not-italic text-sm leading-relaxed text-white/85">
            {settings.addressLine1 ? (
              <>
                <span className="font-bold text-white">{settings.addressLine1}</span>
                <br />
              </>
            ) : null}
            {settings.addressLine2 ? (
              <>
                {settings.addressLine2}
                <br />
              </>
            ) : null}
            {settings.addressLine3}
          </address>

          {/* Embedded Google Map */}
          <div className="mt-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
                {t("footer.mapTitle")}
              </h3>
              <a
                href={mapOpenHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-sun-200 transition hover:text-white"
              >
                Open in Maps
                <Icon name="arrowRight" size={12} />
              </a>
            </div>
            <div className="relative mt-3 h-48 overflow-hidden rounded-3xl border border-white/[0.16] bg-white/10 shadow-soft">
              <iframe
                title={settings.mapPlaceholderTitle || "School location map"}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            {settings.mapPlaceholderTitle ? (
              <p className="mt-2 text-[11px] font-semibold text-white/70">
                {settings.mapPlaceholderTitle}
              </p>
            ) : null}
          </div>
        </div>

        {/* Quick links (editable from admin) */}
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
            {t("footer.linksTitle")}
          </h3>
          {settings.quickLinks.length === 0 ? (
            <p className="mt-4 text-xs text-white/60">No quick links added.</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-1">
              {settings.quickLinks.map((link, idx) => (
                <li key={`${link.href}-${idx}`}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/5 hover:text-white"
                  >
                    <Icon
                      name="arrowRight"
                      size={14}
                      className="text-sun-200 transition group-hover:translate-x-0.5"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {settings.tagline ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <FootstepsIcon variant="primary" size={30} color="#FFF9F0" accent="#FFD76A" />
              <p className="text-[11px] font-semibold leading-snug text-white/75">
                {settings.tagline}
              </p>
            </div>
          ) : null}
        </div>

        {/* Contact + hours (editable from admin) */}
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
              {t("footer.contactTitle")}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {settings.phone ? (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\s/g, "")}`}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25 hover:bg-white/10"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-200">
                      <Icon name="phone" size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wide text-white/[0.55]">
                        {t("footer.phoneLabel")}
                      </span>
                      <span className="block truncate text-sm font-bold">{settings.phone}</span>
                    </span>
                  </a>
                </li>
              ) : null}

              {settings.whatsappNumber ? (
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-2xl border border-fresh-600/40 bg-fresh-600/15 p-3 transition hover:border-fresh-600 hover:bg-fresh-600/25"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-fresh-600 text-white">
                      <Icon name="whatsapp" size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wide text-white/[0.55]">
                        {t("whatsapp.inquiry")}
                      </span>
                      <span className="block truncate text-sm font-bold">{t("footer.whatsappCta")}</span>
                    </span>
                  </a>
                </li>
              ) : null}

              {settings.email ? (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25 hover:bg-white/10"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-200">
                      <Icon name="mail" size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wide text-white/[0.55]">
                        {t("footer.emailLabel")}
                      </span>
                      <span className="block truncate text-sm font-bold">{settings.email}</span>
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          {settings.hours.length > 0 ? (
            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
                {t("footer.hoursTitle")}
              </h3>
              <dl className="mt-4 flex flex-col gap-2">
                {settings.hours.map((row, idx) => (
                  <div
                    key={`${row.label}-${idx}`}
                    className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 text-xs last:border-0"
                  >
                    <dt className="font-semibold text-white/70">{row.label}</dt>
                    <dd className="font-bold text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>

      {/* --------------------------------------------------------- Attribution */}
      <div className="relative border-t border-white/10">
        <div className="section-shell flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between">
          {settings.mentorshipTitle || settings.mentorshipBody ? (
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-sun-200">
                <Icon name="star" size={22} />
              </span>
              <div className="max-w-xl">
                {settings.mentorshipTitle ? (
                  <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
                    {settings.mentorshipTitle}
                  </h3>
                ) : null}
                {settings.mentorshipBody ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    {settings.mentorshipBody}
                  </p>
                ) : null}
              </div>
            </div>
          ) : <div />}
          <BackToTop />
        </div>

        <div className="border-t border-white/10">
          <div className="section-shell flex flex-col items-center justify-between gap-3 py-6 pb-28 text-center lg:flex-row lg:pb-6 lg:text-left">
            <p className="text-[11px] font-semibold text-white/60">
              © {new Date().getFullYear()} {settings.brandFullName}. {settings.copyrightText}
            </p>
            {settings.builtNote ? (
              <p className="text-[11px] font-semibold text-white/60">{settings.builtNote}</p>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
