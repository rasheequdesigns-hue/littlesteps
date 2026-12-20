"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { useSiteSettings } from "@/components/site-settings-provider";
import { buildWhatsappUrl } from "@/lib/site-settings";

const tabs: { href: string; key: string; icon: IconName }[] = [
  { href: "/", key: "nav.home", icon: "home" },
  { href: "/learning", key: "nav.learning", icon: "book" },
  { href: "/activities", key: "nav.activities", icon: "palette" },
  { href: "/gallery", key: "nav.gallery", icon: "camera" },
  { href: "/admissions", key: "nav.admissions", icon: "users" },
];

/**
 * MobileTabBar
 * ------------
 * Thumb-friendly bottom navigation shown on phones and small tablets.
 * Keeps the five things parents look for most within reach of one thumb.
 */
export function MobileTabBar() {
  const { t } = useI18n();
  const { settings } = useSiteSettings();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Floating WhatsApp quick-inquiry button (all screen sizes) */}
      {settings.whatsappNumber ? (
        <a
          href={buildWhatsappUrl(settings.whatsappNumber, settings.whatsappPretext)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("whatsapp.inquiry")}
          title={t("whatsapp.inquiry")}
          className="no-print fixed bottom-[88px] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-fresh-600 text-white shadow-glow transition hover:scale-105 hover:bg-fresh-700 active:scale-95 lg:bottom-6 lg:right-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-fresh-600 animate-pulse-ring"
          />
          <Icon name="whatsapp" size={26} className="relative" />
        </a>
      ) : null}

      {/* Bottom tab bar - mobile & small tablets only */}
      <nav
        aria-label={t("a11y.mobileNav")}
        className="no-print glass fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {tabs.map((tab) => {
            const active = isActive(tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 px-1 py-2.5 text-[10px] font-bold transition ${
                    active ? "text-forest" : "text-ink-faint hover:text-forest"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl transition ${
                      active ? "bg-sage-100 text-forest" : "text-ink-faint"
                    }`}
                  >
                    <Icon name={tab.icon} size={20} />
                  </span>
                  <span className="truncate">{t(tab.key)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
