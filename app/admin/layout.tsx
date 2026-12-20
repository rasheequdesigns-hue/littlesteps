import type { Metadata } from "next";

/**
 * Admin section layout.
 *
 * The dashboard intentionally sits outside the public `(site)` route group, so
 * it inherits the root layout (branded loader + language provider) but none of
 * the marketing chrome (header / footer / mobile tab bar). Staff get a focused,
 * functional surface in the same green & cream identity.
 */

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard | Little Steps",
    template: "%s | Little Steps Admin",
  },
  description: "Staff dashboard for Little Steps Pre-Primary School.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-cream-100">{children}</div>;
}
