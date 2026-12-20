"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { LittleStepsLogo, LittleStepsMark } from "@/components/brand/logo";
import { FootstepsPattern } from "@/components/brand/footsteps";

/**
 * ============================================================================
 * Little Steps - AdminShell
 * ============================================================================
 * The dashboard chrome: a forest-green sidebar carrying the brand mark, the
 * shared navigation, and a cream working area with a translucent top bar.
 *
 * It deliberately reuses the exact same identity as the public site (the logo,
 * the footsteps texture, the green & cream palette) while staying denser and
 * more functional - no playful furniture, just clear information hierarchy.
 * ============================================================================
 */

interface AdminNavItem {
  id: string;
  href: string;
  key: string;
  icon: IconName;
}

const navItems: AdminNavItem[] = [
  { id: "overview", href: "/admin", key: "admin.nav.overview", icon: "home" },
  {
    id: "enquiries",
    href: "/admin#enquiries",
    key: "admin.nav.enquiries",
    icon: "users",
  },
  {
    id: "notices",
    href: "/admin#notices",
    key: "admin.nav.notices",
    icon: "megaphone",
  },
  {
    id: "gallery",
    href: "/admin#gallery",
    key: "admin.nav.gallery",
    icon: "camera",
  },
];

export function AdminShell({
  children,
  active = "overview",
}: {
  children: ReactNode;
  active?: string;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile drawer is open.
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

  const navList = (
    <nav
      aria-label={t("admin.shell.dashboard")}
      className="flex flex-col gap-1"
    >
      {navItems.map((item) => {
        const isActive = item.id === active;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold transition ${
              isActive
                ? "bg-white/[0.14] text-white shadow-soft"
                : "text-white/70 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition ${
                isActive ? "bg-sunshine text-forest" : "bg-white/10 text-sun-200"
              }`}
            >
              <Icon name={item.icon} size={18} />
            </span>
            <span className="truncate">{t(item.key)}</span>
            {isActive ? (
              <FootstepsPattern
                color="#FFF9F0"
                opacity={0.4}
                size={30}
                className="ml-auto h-4 w-8 shrink-0"
              />
            ) : null}
          </a>
        );
      })}
    </nav>
  );

  const sidebarFooter = (
    <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-3">
        <LittleStepsMark tone="inverse" size={36} />
        <span className="min-w-0">
          <span className="block truncate text-xs font-bold">
            {t("admin.shell.signedInAs")}
          </span>
          <span className="block truncate text-[11px] text-white/60">
            {t("admin.shell.role")}
          </span>
        </span>
      </div>
      <a
        href="/"
        className="flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-bold text-white/75 transition hover:bg-white/[0.08] hover:text-white"
      >
        <Icon name="arrowRight" size={17} className="text-sun-200" />
        {t("admin.shell.viewSite")}
      </a>
      <a
        href="/admin/login"
        className="flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-bold text-white/75 transition hover:bg-white/[0.08] hover:text-white"
      >
        <Icon name="key" size={17} className="text-sun-200" />
        {t("admin.shell.signOut")}
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-100">
      {/* ---------------------------------------------------- Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[268px] flex-col overflow-hidden bg-forest text-white lg:flex">
        <FootstepsPattern
          color="#FFF9F0"
          opacity={0.05}
          size={86}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div className="relative flex h-full flex-col p-5">
          <a
            href="/admin"
            className="inline-flex rounded-2xl py-1 focus-visible:outline-none"
            aria-label={t("admin.shell.dashboard")}
          >
            <LittleStepsLogo variant="white" size="sm" showTagline />
          </a>
          <div className="mt-7 flex-1">{navList}</div>
          {sidebarFooter}
        </div>
      </aside>

      {/* ------------------------------------------------------ Mobile drawer */}
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-forest-900/60 backdrop-blur-sm"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col overflow-y-auto bg-forest p-5 text-white shadow-card">
            <div className="flex items-center justify-between gap-3">
              <LittleStepsLogo variant="white" size="sm" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("admin.shell.closeMenu")}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
            <div className="mt-6 flex-1">{navList}</div>
            {sidebarFooter}
          </aside>
        </div>
      ) : null}

      {/* ------------------------------------------------------ Content column */}
      <div className="lg:pl-[268px]">
        <header className="glass sticky top-0 z-30 border-b border-forest/10">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("admin.shell.openMenu")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-forest/15 bg-white/70 text-forest backdrop-blur transition hover:bg-white lg:hidden"
            >
              <Icon name="menu" size={20} />
            </button>

            <a href="/admin" className="lg:hidden">
              <LittleStepsLogo variant="horizontal" size="sm" />
            </a>

            <div className="ml-auto flex items-center gap-2">
              <LanguageToggle compact />
              <span className="hidden items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-3 py-1.5 text-xs font-bold text-forest sm:inline-flex">
                <Icon name="shield" size={14} />
                {t("admin.shell.role")}
              </span>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
