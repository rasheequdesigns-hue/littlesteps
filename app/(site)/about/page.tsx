import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { AboutGovernance } from "@/components/about-governance";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Little Steps Pre-Primary School, Puliyattukulam - our mission, values and how the school is governed by the SKSSF Puliyattukulam Unit with mentorship from the SKSSF Trend State Committee.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.aboutEyebrow"
        titleKey="pages.aboutTitle"
        introKey="pages.aboutIntro"
      />
      <AboutGovernance />
    </>
  );
}
