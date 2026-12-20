import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Programs } from "@/components/programs";
import { DailyRoutine } from "@/components/daily-routine";

export const metadata: Metadata = {
  title: "Learning",
  description:
    "How children learn at Little Steps Pre-Primary School - our play-first learning pillars, the daily routine and the safety and hygiene standards behind every day.",
};

export default function LearningPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.learningEyebrow"
        titleKey="pages.learningTitle"
        introKey="pages.learningIntro"
      />
      <Programs />
      <DailyRoutine />
    </>
  );
}
