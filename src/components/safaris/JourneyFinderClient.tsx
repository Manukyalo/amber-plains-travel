"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Compass,
  MapPin,
  Clock,
  Sparkles,
  Bed,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Info,
  MessageSquare,
} from "lucide-react";
import { SafariPackage } from "@/types";
import { Button } from "@/components/ui/Button";
import { siteSettingsData } from "@/data/siteSettingsData";

interface JourneyFinderClientProps {
  packages: SafariPackage[];
}

const DEPARTURE_OPTIONS = [
  { id: "mombasa", label: "Mombasa / Diani Beach", keywords: ["mombasa", "diani", "ukunda"] },
  { id: "malindi", label: "Malindi / Watamu", keywords: ["malindi", "watamu", "mombasa"] },
  { id: "nairobi", label: "Nairobi", keywords: ["nairobi", "mombasa"] },
  { id: "international", label: "International (Direct Arrival)", keywords: ["mombasa", "diani", "nairobi"] },
];

const DURATION_OPTIONS = [
  { id: "short", label: "2–4 Days", sub: "Short Coastal Escape", min: 1, max: 4 },
  { id: "medium", label: "5–7 Days", sub: "Classic Wilderness", min: 5, max: 7 },
  { id: "extended", label: "8–12 Days", sub: "Grand Odyssey", min: 8, max: 12 },
  { id: "grand", label: "2+ Weeks", sub: "Extended Custom Charter", min: 13, max: 30 },
];

const ACCOMMODATION_OPTIONS = [
  { id: "tented", label: "Luxury Tented Camps", desc: "Canvas suites in the heart of wildlife corridors", keywords: ["tented", "camp", "canvas"] },
  { id: "lodge", label: "Classic Wilderness Lodges", desc: "Stone-built sanctuaries overlooking waterholes", keywords: ["lodge", "serena", "veranda"] },
  { id: "coastal", label: "Coastal Boutique Resorts", desc: "Barefoot oceanfront retreats in Diani or Mombasa", keywords: ["beach", "resort", "oceanview", "diani"] },
  { id: "conservancy", label: "Ultra-Luxury Private Conservancies", desc: "Exclusive low-density reserves with butler service", keywords: ["conservancy", "butler", "ultra-luxury", "private"] },
];

interface MatchedPackage {
  pkg: SafariPackage;
  score: number;
  reasons: string[];
  isExact: boolean;
}

export const JourneyFinderClient: React.FC<JourneyFinderClientProps> = ({ packages }) => {
  const searchParams = useSearchParams();

  const [departure, setDeparture] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [accommodation, setAccommodation] = useState<string>("");
  const [showResults, setShowResults] = useState(false);

  // Derive real experience options from published packages
  const experienceOptions = useMemo(() => {
    return Array.from(new Set(packages.flatMap((p) => p.experienceTypes))).sort();
  }, [packages]);

  // Pre-populate from homepage teaser query params
  useEffect(() => {
    const fromParam = searchParams.get("from");
    const daysParam = searchParams.get("days");
    if (fromParam) {
      const matched = DEPARTURE_OPTIONS.find(
        (d) => d.label.toLowerCase() === fromParam.toLowerCase() || d.id === fromParam.toLowerCase()
      );
      if (matched) setDeparture(matched.id);
    }
    if (daysParam) {
      const matched = DURATION_OPTIONS.find((d) => d.id === daysParam.toLowerCase());
      if (matched) setDuration(matched.id);
    }
  }, [searchParams]);

  const matches: MatchedPackage[] = useMemo(() => {
    if (!showResults) return [];

    const depObj = DEPARTURE_OPTIONS.find((d) => d.id === departure);
    const durObj = DURATION_OPTIONS.find((d) => d.id === duration);
    const accObj = ACCOMMODATION_OPTIONS.find((a) => a.id === accommodation);

    const scored = packages.map((pkg) => {
      let score = 0;
      const reasons: string[] = [];

      // 1. Departure match
      if (depObj) {
        const startLower = pkg.startLocation.toLowerCase();
        const endLower = pkg.endLocation.toLowerCase();
        const hitsDep = depObj.keywords.some(
          (kw) => startLower.includes(kw) || endLower.includes(kw)
        );
        if (hitsDep) {
          score += 25;
          reasons.push(`Departs conveniently from ${pkg.startLocation}`);
        }
      }

      // 2. Duration match
      if (durObj) {
        if (pkg.durationDays >= durObj.min && pkg.durationDays <= durObj.max) {
          score += 35;
          reasons.push(`Matches your ${durObj.label} timeframe (${pkg.durationDays} days)`);
        } else if (Math.abs(pkg.durationDays - durObj.min) <= 2 || Math.abs(pkg.durationDays - durObj.max) <= 2) {
          score += 10;
        }
      }

      // 3. Experience match
      if (experience) {
        if (pkg.experienceTypes.includes(experience)) {
          score += 30;
          reasons.push(`Features ${experience}`);
        }
      }

      // 4. Accommodation style match
      if (accObj) {
        const accText = `${pkg.accommodationNotes} ${pkg.itinerary.map((i) => i.accommodation).join(" ")}`.toLowerCase();
        if (accObj.keywords.some((kw) => accText.includes(kw))) {
          score += 15;
          reasons.push(`Aligned with ${accObj.label.toLowerCase()}`);
        }
      }

      const isExact = score >= 65;
      return { pkg, score, reasons, isExact };
    });

    return scored
      .filter((item) => item.score >= 25)
      .sort((a, b) => b.score - a.score);
  }, [packages, departure, duration, experience, accommodation, showResults]);

  const hasExactMatch = matches.some((m) => m.isExact);
  const isComplete = Boolean(departure && duration && experience && accommodation);

  const selectedSummary = [
    DEPARTURE_OPTIONS.find((d) => d.id === departure)?.label,
    DURATION_OPTIONS.find((d) => d.id === duration)?.label,
    experience,
    ACCOMMODATION_OPTIONS.find((a) => a.id === accommodation)?.label,
  ]
    .filter(Boolean)
    .join(" · ");

  const buildContactUrl = (pkgTitle?: string) => {
    const params = new URLSearchParams();
    if (pkgTitle) params.set("package", pkgTitle);
    const depLabel = DEPARTURE_OPTIONS.find((d) => d.id === departure)?.label;
    if (depLabel) params.set("departure", depLabel);
    if (selectedSummary) params.set("notes", `Journey Finder preferences: ${selectedSummary}`);
    return `/contact?${params.toString()}`;
  };

  const whatsappNumber = siteSettingsData.whatsapp.replace(/[^0-9]/g, "");

  const handleReset = () => {
    setDeparture("");
    setDuration("");
    setExperience("");
    setAccommodation("");
    setShowResults(false);
  };

  return (
    <div className="space-y-12">
      {/* 4-Step Interactive Questionnaire */}
      <div className="bg-safari-card border border-safari-border rounded-xl p-6 sm:p-10 space-y-10 shadow-luxury">
        {/* Step 1: Departure */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono flex items-center justify-center">
              1
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-white font-normal flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold-400" />
              Where would you like to depart from?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DEPARTURE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDeparture(opt.id);
                  setShowResults(false);
                }}
                className={`p-4 rounded-lg border text-left transition-all ${
                  departure === opt.id
                    ? "bg-gold-400/15 border-gold-400 text-white"
                    : "bg-safari-night/60 border-safari-border text-safari-sand/80 hover:border-gold-400/40 hover:text-white"
                }`}
              >
                <span className="text-xs font-mono block">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Days */}
        <div className="space-y-4 pt-8 border-t border-safari-border/70">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono flex items-center justify-center">
              2
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-white font-normal flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-400" />
              How many days do you have?
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {DURATION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDuration(opt.id);
                  setShowResults(false);
                }}
                className={`p-4 rounded-lg border text-left transition-all ${
                  duration === opt.id
                    ? "bg-gold-400/15 border-gold-400 text-white"
                    : "bg-safari-night/60 border-safari-border text-safari-sand/80 hover:border-gold-400/40 hover:text-white"
                }`}
              >
                <span className="font-serif text-lg block text-white">{opt.label}</span>
                <span className="text-[11px] font-mono text-safari-sand/60">{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Experience */}
        <div className="space-y-4 pt-8 border-t border-safari-border/70">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono flex items-center justify-center">
              3
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-white font-normal flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              What kind of experience interests you?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {experienceOptions.map((exp) => (
              <button
                key={exp}
                type="button"
                onClick={() => {
                  setExperience(exp);
                  setShowResults(false);
                }}
                className={`px-5 py-3 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  experience === exp
                    ? "bg-gold-400 border-gold-400 text-safari-night font-semibold"
                    : "bg-safari-night/60 border-safari-border text-safari-sand/80 hover:border-gold-400/50 hover:text-white"
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>

        {/* Step 4: Accommodation */}
        <div className="space-y-4 pt-8 border-t border-safari-border/70">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-mono flex items-center justify-center">
              4
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-white font-normal flex items-center gap-2">
              <Bed className="w-4 h-4 text-gold-400" />
              What accommodation style do you prefer?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACCOMMODATION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setAccommodation(opt.id);
                  setShowResults(false);
                }}
                className={`p-4 rounded-lg border text-left transition-all ${
                  accommodation === opt.id
                    ? "bg-gold-400/15 border-gold-400 text-white"
                    : "bg-safari-night/60 border-safari-border text-safari-sand/80 hover:border-gold-400/40 hover:text-white"
                }`}
              >
                <span className="font-serif text-base block text-white">{opt.label}</span>
                <span className="text-xs font-light text-safari-sand/65 mt-0.5 block">
                  {opt.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit / Reset Row */}
        <div className="pt-6 border-t border-safari-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-safari-sand/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Selections
          </button>

          <Button
            type="button"
            variant="primary"
            size="lg"
            disabled={!isComplete}
            onClick={() => setShowResults(true)}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            {isComplete ? "Match My Safari Collection" : "Select All 4 Preferences"}
          </Button>
        </div>
      </div>

      {/* Results Section */}
      {showResults && (
        <div className="space-y-8 animate-fadeIn">
          {/* Disclaimer */}
          <div className="flex items-start gap-3 p-4 rounded-lg bg-safari-card border border-gold-400/30 text-xs text-safari-sand/80 font-light">
            <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <p>
              These recommendations match your preferences against our published itineraries. They
              are <strong className="text-white font-medium">not</strong> live lodge availability or
              confirmed bookings — our Mombasa safari directors verify exact camp dates and private
              vehicle allocations personally upon enquiry.
            </p>
          </div>

          {matches.length > 0 ? (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
                  {hasExactMatch ? "Tailored Matches Found" : "Closest Published Expeditions"}
                </span>
                <h3 className="font-serif text-3xl text-white font-normal mt-1">
                  Recommended from The Amber Collection
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {matches.map(({ pkg, reasons, isExact }) => (
                  <article
                    key={pkg.id}
                    className={`bg-safari-card border rounded-lg overflow-hidden flex flex-col justify-between shadow-luxury ${
                      isExact ? "border-gold-400/50" : "border-safari-border"
                    }`}
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={pkg.heroImage}
                          alt={pkg.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-safari-card via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="px-3 py-1 rounded-full bg-safari-night/90 text-white text-[11px] font-mono">
                            {pkg.durationDays} Days
                          </span>
                          {isExact && (
                            <span className="px-3 py-1 rounded-full bg-gold-400 text-safari-night text-[11px] font-mono font-semibold">
                              Strong Match
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div>
                          <span className="text-[11px] font-mono text-gold-400">
                            {pkg.destinations.join(" · ")}
                          </span>
                          <h4 className="font-serif text-2xl text-white font-normal mt-1">
                            {pkg.title}
                          </h4>
                          <p className="text-xs text-safari-sand/75 font-light mt-2 leading-relaxed">
                            {pkg.subtitle}
                          </p>
                        </div>

                        {/* Why it matches */}
                        {reasons.length > 0 && (
                          <div className="p-4 rounded bg-safari-night/70 border border-safari-border/70 space-y-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-gold-300 block">
                              Why this fits your journey
                            </span>
                            <ul className="space-y-1.5">
                              {reasons.map((r, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs text-safari-sand/85 font-light"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-safari-border/60 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-safari-sand/50 block">
                          Indicative From
                        </span>
                        <span className="font-serif text-xl text-gold-400">
                          ${pkg.pricing.indicativeUsd.toLocaleString()}
                        </span>
                        <span className="text-xs text-safari-sand/60"> / guest</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={buildContactUrl(pkg.title)}
                          className="px-4 py-2 rounded border border-gold-400/50 text-xs font-mono uppercase tracking-wider text-gold-300 hover:bg-gold-400/10 transition-colors"
                        >
                          Enquire This Route
                        </Link>
                        <Link
                          href={`/safaris/${pkg.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-gold-400 text-safari-night text-xs font-mono font-semibold uppercase tracking-wider hover:bg-gold-300 transition-colors"
                        >
                          Itinerary <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {/* Bespoke Personalized Safari Enquiry Fallback / Companion */}
          <div className="bg-safari-card border border-gold-400/30 rounded-xl p-8 sm:p-10 text-center space-y-5">
            <Compass className="w-9 h-9 text-gold-400 mx-auto" />
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              {matches.length === 0
                ? "Let Us Design This Route From Scratch"
                : "Want to Customize Any Detail?"}
            </h3>
            <p className="text-sm font-light text-safari-sand/75 max-w-xl mx-auto leading-relaxed">
              {matches.length === 0
                ? "No pre-published itinerary matches that exact combination — which is where our Mombasa expedition directors excel. Send us your preferences and we will craft a private route for your dates."
                : "Every Amber Plains journey can be tailored with extra coastal days in Diani, private charter flights, or specific camps."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button
                href={buildContactUrl()}
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Request Personalized Safari Enquiry
              </Button>
              <Link
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello Amber Plains Travel, I used the Journey Finder with preferences: ${selectedSummary}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-safari-border text-xs font-mono uppercase tracking-wider text-safari-sand hover:text-gold-300 hover:border-gold-400 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-gold-400" />
                Discuss on WhatsApp
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
