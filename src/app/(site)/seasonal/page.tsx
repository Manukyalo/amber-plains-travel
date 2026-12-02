import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Calendar, CloudSun, Compass, Info, ArrowRight, Sparkles } from "lucide-react";
import { packageService } from "@/services/packageService";
import { destinationService } from "@/services/destinationService";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/safaris/PackageCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Seasonal Travel Intelligence | When to Visit Kenya | Amber Plains Travel",
  description:
    "Month-by-month East Africa safari calendar: Great Migration river crossings, Amboseli Kilimanjaro clarity, Tsavo dry seasons, and Swahili Coast sea conditions.",
  alternates: {
    canonical: "https://amberplains.co.ke/seasonal",
  },
};

interface MonthlyIntelligence {
  month: string;
  season: "Peak" | "High" | "Green";
  weather: string;
  migrationNote: string;
  destinationHighlights: { destination: string; highlight: string }[];
}

const MONTHLY_CALENDAR: MonthlyIntelligence[] = [
  {
    month: "January",
    season: "High",
    weather: "Warm, dry savannah days; clear dawn skies around Mount Kilimanjaro.",
    migrationNote: "Resident Mara predators active; coastal seas calm and clear.",
    destinationHighlights: [
      { destination: "Amboseli", highlight: "Crisp early-morning Kilimanjaro backdrops" },
      { destination: "Swahili Coast", highlight: "Excellent underwater visibility at Kisite-Mpunguti" },
    ],
  },
  {
    month: "February",
    season: "High",
    weather: "Peak dry warmth across Tsavo and Amboseli; gentle Kaskazi coastal breeze.",
    migrationNote: "Strong big-cat visibility in short grass plains.",
    destinationHighlights: [
      { destination: "Tsavo", highlight: "Large elephant herds gathering at Aruba Dam & Galana" },
      { destination: "Diani & Wasini", highlight: "Optimal dhow sailing & dolphin encounters" },
    ],
  },
  {
    month: "March",
    season: "Green",
    weather: "Transition toward long rains late in the month; warm tropical humidity.",
    migrationNote: "Lush landscapes and migratory bird arrivals.",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Quiet conservancies with resident lions and cheetahs" },
      { destination: "Swahili Coast", highlight: "Warm waters before the April rains" },
    ],
  },
  {
    month: "April",
    season: "Green",
    weather: "Long rains bring dramatic afternoon skies and emerald grasslands.",
    migrationNote: "Value green-season tariffs with very low vehicle density.",
    destinationHighlights: [
      { destination: "Amboseli", highlight: "Dramatic cloud formations and lush wetlands" },
      { destination: "Tsavo", highlight: "Vibrant wildflowers and newborn wildlife" },
    ],
  },
  {
    month: "May",
    season: "Green",
    weather: "Rains taper toward late May; cool evenings in highland reserves.",
    migrationNote: "Great Migration herds begin moving northward toward the Mara.",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Private conservancies at serene green-season rates" },
      { destination: "Tsavo West", highlight: "Crystalline Mzima Springs and green Chyulu hills" },
    ],
  },
  {
    month: "June",
    season: "High",
    weather: "Dry season returns; crisp mornings and golden afternoon light.",
    migrationNote: "Early Great Migration herds begin entering the southern Mara.",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Build-up of wildebeest & zebra herds" },
      { destination: "Amboseli", highlight: "Clearer Kilimanjaro views return" },
    ],
  },
  {
    month: "July",
    season: "Peak",
    weather: "Cool, dry highland mornings in the Mara; comfortable dry days in Tsavo.",
    migrationNote: "Typical onset of Mara River crossings (weather-dependent).",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Peak migration period & intense predator dynamics" },
      { destination: "Tsavo East", highlight: "Dust-red elephants along the Galana River" },
    ],
  },
  {
    month: "August",
    season: "Peak",
    weather: "Dry savannah conditions across Kenya; ideal game-viewing visibility.",
    migrationNote: "Height of the Great Migration river crossing season.",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Mega-herds across Mara North & main reserve" },
      { destination: "Amboseli", highlight: "Tusker bulls traversing the Enkongo Narok swamps" },
    ],
  },
  {
    month: "September",
    season: "Peak",
    weather: "Dry, golden light; warm afternoons and brisk starlit nights.",
    migrationNote: "Continued migration presence and high big-cat activity.",
    destinationHighlights: [
      { destination: "Maasai Mara", highlight: "Superb photographic light and river crossings" },
      { destination: "Tsavo", highlight: "Concentrated wildlife at Mudanda Rock & waterholes" },
    ],
  },
  {
    month: "October",
    season: "High",
    weather: "Warming savannahs ahead of short rains; calm coastal waters return.",
    migrationNote: "Herds begin southward movement; fewer vehicles than August.",
    destinationHighlights: [
      { destination: "Swahili Coast", highlight: "Return of peak reef clarity in Kisite-Mpunguti" },
      { destination: "Maasai Mara", highlight: "Late-season crossings and quiet conservancies" },
    ],
  },
  {
    month: "November",
    season: "Green",
    weather: "Brief afternoon short rains; refreshed air and clear morning light.",
    migrationNote: "Green-season value rates across lodges and bush flights.",
    destinationHighlights: [
      { destination: "Amboseli", highlight: "Clear post-rain Kilimanjaro sunrises" },
      { destination: "Diani Beach", highlight: "Warm Indian Ocean & whale shark season begins" },
    ],
  },
  {
    month: "December",
    season: "Peak",
    weather: "Festive dry warmth along the coast; sunny savannah mornings.",
    migrationNote: "Year-round resident wildlife & festive bush-to-beach combinations.",
    destinationHighlights: [
      { destination: "Bush-to-Beach", highlight: "Signature Tsavo + Diani Beach holiday pairings" },
      { destination: "Maasai Mara", highlight: "Lush plains with abundant resident prides" },
    ],
  },
];

const seasonBadge: Record<MonthlyIntelligence["season"], string> = {
  Peak: "bg-gold-400 text-safari-night",
  High: "bg-gold-200/90 text-safari-night",
  Green: "bg-emerald-800/60 text-emerald-200 border border-emerald-500/30",
};

export default async function SeasonalPage() {
  const [packages, destinations] = await Promise.all([
    packageService.getAllPackages(),
    destinationService.getAllDestinations(),
  ]);

  return (
    <div className="pt-32 pb-24 bg-safari-night text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeading
          eyebrow="Seasonal Travel Intelligence"
          title="East Africa Through the Seasons"
          description="Understand how Kenya's rains, coastal monsoons, and wildlife movements shape each month — so you can choose the rhythm that matches your expedition."
          align="center"
          theme="dark"
        />

        {/* Guidance Disclaimer */}
        <div className="flex items-start gap-3 p-5 rounded-lg bg-safari-card border border-gold-400/30 text-xs sm:text-sm text-safari-sand/80 font-light leading-relaxed max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white font-medium">Editorial Guidance Notice:</strong> Seasonal
            notes reflect historical climate and ecological patterns across Kenya. Wildlife
            movements — including Great Migration river crossings and Kilimanjaro cloud cover —
            depend on natural weather variability and cannot be guaranteed on specific dates.
          </p>
        </div>

        {/* 12-Month Calendar Grid */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-gold-400" />
              Month-by-Month Safari Calendar
            </h2>
            <div className="flex items-center gap-4 text-xs font-mono text-safari-sand/70">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-400" /> Peak
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-200" /> High
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Green (Value)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MONTHLY_CALENDAR.map((item) => (
              <article
                key={item.month}
                className="bg-safari-card border border-safari-border rounded-lg p-6 space-y-4 hover:border-gold-400/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-white font-normal">{item.month}</h3>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${seasonBadge[item.season]}`}
                  >
                    {item.season} Season
                  </span>
                </div>

                <div className="space-y-2 text-xs font-light text-safari-sand/80">
                  <p className="flex items-start gap-2">
                    <CloudSun className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{item.weather}</span>
                  </p>
                  <p className="flex items-start gap-2 text-gold-200/90">
                    <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{item.migrationNote}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-safari-border/60 space-y-2">
                  {item.destinationHighlights.map((dh, idx) => (
                    <div key={idx} className="text-xs">
                      <span className="font-mono text-gold-400">{dh.destination}: </span>
                      <span className="text-safari-sand/75 font-light">{dh.highlight}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Destination Climate & Best Time Summary */}
        <section className="space-y-6 pt-8 border-t border-safari-border">
          <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-gold-400" />
            Destination-Specific Seasonal Profiles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                className="p-6 bg-safari-card border border-safari-border rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl text-white">{dest.name}</h3>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="text-xs font-mono text-gold-400 hover:underline inline-flex items-center gap-1"
                  >
                    Explore <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <p className="text-xs text-safari-sand/75 font-light">
                  <strong className="text-white font-normal">Best Window:</strong>{" "}
                  {dest.bestTimeToVisit}
                </p>
                <p className="text-xs text-safari-sand/70 font-light">
                  <strong className="text-white font-normal">Climate:</strong> {dest.climate}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Packages */}
        <section className="space-y-8 pt-8 border-t border-safari-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
                Seasonal Expeditions
              </span>
              <h2 className="font-serif text-3xl text-white font-normal mt-1">
                Featured Itineraries With Seasonal Tariffs
              </h2>
            </div>
            <Button href="/safaris/journey-finder" variant="outline" size="sm">
              Use Journey Finder
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
