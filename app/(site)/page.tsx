import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { AboutGovernance } from "@/components/about-governance";
import { Programs } from "@/components/programs";
import { DailyRoutine } from "@/components/daily-routine";
import { Announcements } from "@/components/announcements";
import { Gallery } from "@/components/gallery";
import { AdmissionsForm } from "@/components/admissions-form";
import { FootstepsIcon } from "@/components/brand/footsteps";

export const metadata: Metadata = {
  title: "Little Steps Pre-Primary School | SKSSF Puliyattukulam Unit",
  description:
    "Admissions open for Playgroup, Nursery, LKG and UKG at Little Steps Pre-Primary School, Puliyattukulam (Malappuram, Kerala). A joyful, safe and nurturing first school mentored by the SKSSF Trend State Committee.",
};

/**
 * Structured data helps search engines and local listings understand the
 * school. Update the placeholder fields (telephone, geo, address) once the
 * school office confirms them.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: "Little Steps Pre-Primary School",
  description:
    "Pre-primary school for children aged 2.5 to 6, run by the SKSSF Puliyattukulam Unit with mentorship from the SKSSF Trend State Committee.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SKSSF Puliyattukulam Unit, Puliyattukulam",
    addressLocality: "Puliyattukulam, Malappuram",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  parentOrganization: {
    "@type": "Organization",
    name: "SKSSF Puliyattukulam Unit",
  },
  areaServed: "Malappuram, Kerala",
  openingHours: ["Mo-Fr 08:30-13:00", "Sa 09:00-12:00"],
};

/**
 * A small branded footnote motif - the walking footsteps - used to separate
 * major sections so the custom brand identity reads between the content blocks.
 */
function FootstepsSeparator() {
  return (
    <div aria-hidden="true" className="flex justify-center py-2">
      <FootstepsIcon
        variant="walk"
        size={40}
        color="var(--ls-sage, #A8C5A0)"
        accent="var(--ls-fresh, #65A66F)"
        className="opacity-80"
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <FootstepsSeparator />
      <AboutGovernance />
      <Programs />
      <DailyRoutine />
      <FootstepsSeparator />
      <Announcements />
      <Gallery />
      <AdmissionsForm />
    </>
  );
}
