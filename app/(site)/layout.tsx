import { SiteHeader } from "@/components/site-header";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { BrandFooter } from "@/components/brand/footer";

/**
 * Public site layout.
 *
 * Every marketing / parent-facing page lives inside this route group, so the
 * branded header, footer and thumb-friendly mobile tab bar are mounted once and
 * shared everywhere. The admin dashboard intentionally sits outside this group
 * (see app/admin) so it keeps a functional, professional chrome instead.
 */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <BrandFooter />
      <MobileTabBar />
    </>
  );
}
