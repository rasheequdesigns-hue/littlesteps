import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Gallery } from "@/components/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Little Steps Pre-Primary School, Puliyattukulam - classrooms, play time, activities and celebrations.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrowKey="pages.galleryEyebrow"
        titleKey="pages.galleryTitle"
        introKey="pages.galleryIntro"
      />
      <Gallery />
    </>
  );
}
