import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Activities } from "@/components/activities";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Activities and celebrations at Little Steps Pre-Primary School - art, music, festivals, sports, storytelling and nature play that make every week memorable.",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.activitiesEyebrow"
        titleKey="pages.activitiesTitle"
        introKey="pages.activitiesIntro"
      />
      <Activities />
    </>
  );
}
