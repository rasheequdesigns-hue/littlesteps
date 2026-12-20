"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { BackToTop } from "@/components/ui";
import { FootstepsIcon, FootstepsPattern } from "@/components/brand/footsteps";
import { OrganicShape } from "@/components/brand/organic";
import {
  PHONE_IS_PLACEHOLDER,
  SCHOOL_EMAIL,
  SCHOOL_PHONE,
  WHATSAPP_IS_PLACEHOLDER,
  whatsappLink,
} from "@/lib/site";

/**
 * ============================================================================
 * Little Steps - BrandFooter
 * ============================================================================
 * The shared site footer. Forest green canvas, the white logo lockup, the
 * footsteps motif as a soft background texture and organic corner shapes -
 * so the identity carries all the way to the bottom of every page.
 * ============================================================================
 */

const quickLinks = [
  { href: "/about", key: "nav.about" },
  { href: "/learning", key: "nav.learning" },
  { href: "/activities", key: "nav.activities" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/admissions", key: "nav.admissions" },
  { href: "/contact", key: "nav.contact" },
];

const hoursRows = [
  { labelKey: "footer.hours1", valueKey: "footer.hours1Value" },
  { labelKey: "footer.hours2", valueKey: "footer.hours2Value" },
  { labelKey: "footer.hours3", valueKey: "footer.hours3Value" },
];

export function BrandFooter() {
  const { t } = useI18n();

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
            aria-label={t("brand.fullName")}
          >
            <Image
              src="/logo.png"
              alt={t("brand.fullName")}
              width={200}
              height={47}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <h3 className="mt-7 text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
            {t("footer.visitTitle")}
          </h3>
          <address className="mt-3 not-italic text-sm leading-relaxed text-white/85">
            <span className="font-bold text-white">{t("footer.address")}</span>
            <br />
            {t("footer.addressLine2")}
            <br />
            {t("footer.addressLine3")}
          </address>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-sun-200/50 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sun-200">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sun" />
              {t("common.placeholder")}
            </span>
            <span className="text-[11px] font-semibold text-white/60">
              {t("footer.placeholderNote")}
            </span>
          </div>

          {/* Map placeholder frame */}
          <div className="mt-6">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
              {t("footer.mapTitle")}
            </h3>
            <div className="relative mt-3 h-40 overflow-hidden rounded-3xl border border-white/[0.12] bg-white/5">
              <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
              <div
                aria-hidden="true"
                className="absolute -left-6 top-6 h-24 w-24 rounded-full bg-fresh-600/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/3 w-px bg-white/10"
              />
              <div className="relative flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-forest">
                  <Icon name="map" size={22} />
                </span>
                <p className="text-xs font-extrabold">{t("footer.mapPlaceholder")}</p>
                <p className="max-w-xs text-[10px] leading-relaxed text-white/60">
                  {t("footer.mapNote")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
            {t("footer.linksTitle")}
          </h3>
          <ul className="mt-4 flex flex-col gap-1">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/5 hover:text-white"
                >
                  <Icon
                    name="arrowRight"
                    size={14}
                    className="text-sun-200 transition group-hover:translate-x-0.5"
                  />
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <FootstepsIcon variant="primary" size={30} color="#FFF9F0" accent="#FFD76A" />
            <p className="text-[11px] font-semibold leading-snug text-white/75">
              {t("brand.tagline")}
            </p>
          </div>
        </div>

        {/* Contact + hours */}
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
              {t("footer.contactTitle")}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`tel:${SCHOOL_PHONE.replace(/\s/g, "")}`}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25 hover:bg-white/10"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-200">
                    <Icon name="phone" size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wide text-white/[0.55]">
                      {t("footer.phoneLabel")}
                    </span>
                    <span className="block truncate text-sm font-bold">{SCHOOL_PHONE}</span>
                    {PHONE_IS_PLACEHOLDER ? (
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wide text-sun-200">
                        {t("common.placeholder")}
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(t("footer.whatsappPretext"))}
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
                    {WHATSAPP_IS_PLACEHOLDER ? (
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wide text-sun-200">
                        {t("common.placeholder")}
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SCHOOL_EMAIL}`}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25 hover:bg-white/10"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-200">
                    <Icon name="mail" size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wide text-white/[0.55]">
                      {t("footer.emailLabel")}
                    </span>
                    <span className="block truncate text-sm font-bold">{SCHOOL_EMAIL}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
              {t("footer.hoursTitle")}
            </h3>
            <dl className="mt-4 flex flex-col gap-2">
              {hoursRows.map((row) => (
                <div
                  key={row.labelKey}
                  className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 text-xs last:border-0"
                >
                  <dt className="font-semibold text-white/70">{t(row.labelKey)}</dt>
                  <dd className="font-bold text-white">{t(row.valueKey)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------- Attribution */}
      <div className="relative border-t border-white/10">
        <div className="section-shell flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-sun-200">
              <Icon name="star" size={22} />
            </span>
            <div className="max-w-xl">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">
                {t("footer.mentorshipTitle")}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                {t("footer.mentorshipBody")}
              </p>
            </div>
          </div>
          <BackToTop />
        </div>

        <div className="border-t border-white/10">
          <div className="section-shell flex flex-col items-center justify-between gap-3 py-6 pb-28 text-center lg:flex-row lg:pb-6 lg:text-left">
            <p className="text-[11px] font-semibold text-white/60">
              © {new Date().getFullYear()} {t("brand.fullName")}. {t("footer.rights")}
            </p>
            <p className="text-[11px] font-semibold text-white/60">{t("footer.builtNote")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
