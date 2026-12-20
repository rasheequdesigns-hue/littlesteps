import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SiteSettingsProvider } from "@/components/site-settings-provider";

export const metadata: Metadata = {
  title: {
    default: "Little Steps Pre-Primary School | SKSSF Puliyattukulam Unit",
    template: "%s | Little Steps Pre-Primary School",
  },
  description:
    "Little Steps Pre-Primary School, Puliyattukulam (Malappuram, Kerala) - a joyful, safe and nurturing first school for children aged 2.5 to 6, run by the SKSSF Puliyattukulam Unit with mentorship from the SKSSF Trend State Committee.",
  keywords: [
    "Little Steps Pre-Primary School",
    "SKSSF Puliyattukulam",
    "SKSSF Trend State Committee",
    "playgroup Malappuram",
    "nursery Kerala",
    "LKG UKG readiness",
    "pre-primary admission",
  ],
  authors: [{ name: "SKSSF Puliyattukulam Unit" }],
  openGraph: {
    title: "Little Steps Pre-Primary School",
    description:
      "A joyful, safe and nurturing first school in Puliyattukulam, Malappuram - guided by the SKSSF Trend State Committee.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#244C38",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Noto+Sans+Malayalam:wght@400;600;700&display=swap"
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <LanguageProvider>
          <SiteSettingsProvider>{children}</SiteSettingsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
