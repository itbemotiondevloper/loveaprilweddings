import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { CreationJourneySection } from "@/components/home/CreationJourneySection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { DestinationsPreviewSection } from "@/components/home/DestinationsPreviewSection";
import { PeopleAndProcessSection } from "@/components/home/PeopleAndProcessSection";
import { PhilosophyStatementSection } from "@/components/home/PhilosophyStatementSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Love April Weddings — A Wedding in Motion",
  description:
    "Bespoke luxury wedding planning for extraordinary beginnings. Thoughtfully curated celebrations with personal attention and timeless editorial aesthetics.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <CreationJourneySection />
      <ServicesPreviewSection />
      <GalleryPreviewSection />
      <DestinationsPreviewSection />
      <PeopleAndProcessSection />
      <PhilosophyStatementSection />
      <SiteFooter variant="full" />
    </>
  );
}
