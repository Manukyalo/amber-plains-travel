import React from "react";
import { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AmberCollectionCarousel } from "@/components/home/AmberCollectionCarousel";
import { DestinationsDiscovery } from "@/components/home/DestinationsDiscovery";
import { ExperiencesGrid } from "@/components/home/ExperiencesGrid";
import { SeasonalIntelligence } from "@/components/home/SeasonalIntelligence";
import { ShortEscapesSection } from "@/components/home/ShortEscapesSection";
import { CuratedGalleryPreview } from "@/components/home/CuratedGalleryPreview";
import { BrandStory } from "@/components/home/BrandStory";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { JourneyFinderTeaser } from "@/components/home/JourneyFinderTeaser";
import { AppPromoSection } from "@/components/home/AppPromoSection";
import { EnquiryCtaSection } from "@/components/home/EnquiryCtaSection";

import { packageService } from "@/services/packageService";
import { destinationService } from "@/services/destinationService";
import { experienceService } from "@/services/experienceService";
import { galleryService } from "@/services/galleryService";
import { testimonialService } from "@/services/testimonialService";

export const metadata: Metadata = {
  title: "Amber Plains Travel | Bespoke East African Safaris & Coastal Expeditions",
  description:
    "Private luxury safaris departing Mombasa and Diani Beach. Experience Tsavo's red elephants, Amboseli under Mount Kilimanjaro, and the Maasai Mara migration.",
  alternates: {
    canonical: "https://amberplains.co.ke",
  },
};

export default async function HomePage() {
  const [packages, destinations, experiences, galleryItems, testimonials] =
    await Promise.all([
      packageService.getAllPackages(),
      destinationService.getFeaturedDestinations(),
      experienceService.getAllExperiences(),
      galleryService.getCuratedPreview(6),
      testimonialService.getAllTestimonials(),
    ]);

  return (
    <>
      {/* 1. Cinematic Hero Experience */}
      <HeroSection />

      {/* 2. The Amber Collection Package Carousel */}
      <div id="amber-collection">
        <AmberCollectionCarousel packages={packages} />
      </div>

      {/* 3. Explore East Africa Destination Discovery */}
      <DestinationsDiscovery destinations={destinations} />

      {/* 4. Travel by Experience */}
      <ExperiencesGrid experiences={experiences} />

      {/* 5. Seasonal Travel Intelligence */}
      <SeasonalIntelligence />

      {/* 6. Short Safari Escapes */}
      <ShortEscapesSection packages={packages} />

      {/* 7. The African Light Visual Destination Explorer */}
      <CuratedGalleryPreview items={galleryItems} />

      {/* 8. Why Amber Plains */}
      <BrandStory />

      {/* 9. Guest Reflections */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 10. Amber Journey Finder Teaser */}
      <JourneyFinderTeaser />

      {/* 11. Amber Plains Companion Application */}
      <AppPromoSection />

      {/* 12. Premium Enquiry Experience (Editorial Footer rendered in layout) */}
      <EnquiryCtaSection />
    </>
  );
}
