import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { AdmissionsForm } from "@/components/admissions-form";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions at Little Steps Pre-Primary School, Puliyattukulam - apply for Playgroup, Nursery, LKG and UKG with a simple enquiry form.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.admissionsEyebrow"
        titleKey="pages.admissionsTitle"
        introKey="pages.admissionsIntro"
      />
      <AdmissionsForm />
    </>
  );
}
