import React, { Suspense } from "react";
import { Metadata } from "next";
import { packageService } from "@/services/packageService";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JourneyFinderClient } from "@/components/safaris/JourneyFinderClient";

export const metadata: Metadata = {
  title: "Amber Journey Finder | Tailor-Made Safari Discovery | Amber Plains Travel",
  description:
    "Answer four simple questions about your departure point, timeframe, experience style, and accommodation preference to discover matching Kenya safaris.",
  alternates: {
    canonical: "https://amberplains.co.ke/safaris/journey-finder",
  },
};

export default async function JourneyFinderPage() {
  const packages = await packageService.getAllPackages();

  return (
    <div className="pt-32 pb-24 bg-safari-night text-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          eyebrow="Amber Journey Finder"
          title="Discover Your Ideal Expedition"
          description="Share your departure point, available days, desired wildlife experience, and camp style. We will match you with verified itineraries from our collection."
          align="center"
          theme="dark"
        />

        <Suspense
          fallback={
            <div className="h-96 rounded-xl bg-safari-card border border-safari-border animate-pulse" />
          }
        >
          <JourneyFinderClient packages={packages} />
        </Suspense>
      </div>
    </div>
  );
}
