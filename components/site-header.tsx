"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { BrandButton } from "@/components/brand/buttons";

/** Primary route navigation shared by the desktop bar and the mobile panel. */
const navItems = [
  { href: "/about", key: "nav.about" },
  { href: "/learning", key: "nav.learning" },
  { href: "/activities", key: "nav.activities" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/admissions", key: "nav.admissions" },
  { href: "/contact", key: "nav.contact" },
];

export function SiteHeader() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Subtle elevation once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-forest/10 shadow-soft"
          : "bg-cream/75 backdrop-blur-md"
      }`}
    >
      {/* Minimal top accent line (Forest Green + Sunshine Gold only) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-forest via-fresh to-sun"
      />

      <div className="section-shell flex h-[72px] items-center justify-between gap-3">
        {/* Brand — official logo */}
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center rounded-2xl py-1 transition hover:opacity-90 focus-visible:outline-none"
          aria-label={`${t("brand.fullName")} - ${t("nav.home")}`}
        >
          <Image
            src="/logo.png"
            alt={t("brand.fullName")}
            width={176}
            height={41}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop navigation — visible from lg (1024px+) */}
        <nav
          aria-label={t("a11y.primaryNav")}
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-bold transition xl:px-3.5 xl:text-sm ${
                  active
                    ? "bg-forest/10 text-forest"
                    : "text-ink-soft hover:bg-forest/5 hover:text-forest"
                }`}
              >
                {t(item.key)}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-sun-600"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right-side actions */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <LanguageToggle compact />
          </div>
          <BrandButton
            href="/admissions"
            variant="accent"
            size="sm"
            className="hidden lg:inline-flex"
          >
            {t("nav.apply")}
            <Icon name="arrowRight" size={16} />
          </BrandButton>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-forest/15 bg-white/85 text-forest shadow-soft backdrop-blur transition hover:bg-white lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="glass max-h-[calc(100vh-76px)] overflow-y-auto border-t border-forest/10 shadow-card lg:hidden"
      >
        <nav
          aria-label={t("a11y.primaryNav")}
          className="section-shell flex flex-col gap-1 py-5"
        >
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`rounded-2xl px-4 py-3.5 text-base font-bold transition hover:bg-forest/5 ${
              isActive("/") ? "bg-sage-100 text-forest" : "text-forest"
            }`}
          >
            {t("nav.home")}
          </Link>
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ animationDelay: `${i * 40}ms` }}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`animate-fade-up rounded-2xl px-4 py-3.5 text-base font-bold transition hover:bg-forest/5 ${
                isActive(item.href) ? "bg-sage-100 text-forest" : "text-forest"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
            <span className="text-xs font-bold uppercase tracking-wide text-ink-faint">
              {t("nav.language")}
            </span>
            <LanguageToggle />
          </div>
          <BrandButton href="/admissions" variant="accent" className="mt-3 w-full">
            {t("nav.apply")}
            <Icon name="arrowRight" size={16} />
          </BrandButton>
        </nav>
      </div>
    </header>
  );
}
