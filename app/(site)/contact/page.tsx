import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact and visit Little Steps Pre-Primary School, Puliyattukulam (Malappuram, Kerala) - phone, WhatsApp, email, office hours and directions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.contactEyebrow"
        titleKey="pages.contactTitle"
        introKey="pages.contactIntro"
      />
      <ContactSection />
    </>
  );
}
