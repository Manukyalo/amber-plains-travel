"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Clock, MapPin, Sparkles } from "lucide-react";

/**
 * Amber Journey Finder — inline 2-step teaser on homepage.
 * Full 4-step finder lives at /safaris/journey-finder.
 * This version collects departure point + trip length,
 * then links to the full finder with pre-populated params.
 */

const departures = [
  "Mombasa / Diani Beach",
  "Nairobi",
  "Malindi / Watamu",
  "International (direct flight)",
];

const durations = [
  { label: "2–4 Days", value: "short" },
  { label: "5–7 Days", value: "medium" },
  { label: "8–12 Days", value: "extended" },
  { label: "2+ Weeks", value: "grand" },
];

export const JourneyFinderTeaser: React.FC = () => {
  const [departure, setDeparture] = useState<string>("");
  const [duration, setDuration] = useState<string>("");

  const isReady = departure && duration;

  const finderUrl = isReady
    ? `/safaris/journey-finder?from=${encodeURIComponent(departure)}&days=${duration}`
    : "/safaris/journey-finder";

  return (
    <section className="py-20 lg:py-24 bg-safari-cream text-safari-night border-t border-safari-sand/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-700 text-xs font-mono uppercase tracking-widest mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>Amber Journey Finder</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-3">
            Find Your Perfect Safari
          </h2>
          <p className="text-sm font-light text-safari-stone/80 max-w-lg mx-auto leading-relaxed">
            Answer two quick questions and we&rsquo;ll match you with the right expedition from our
            collection — or craft a bespoke itinerary to your exact design.
          </p>
        </div>

        {/* Two-step mini form */}
        <div className="bg-white rounded-xl border border-safari-sand/60 shadow-editorial p-6 sm:p-8 space-y-7">
          {/* Step 1: Departure */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-safari-stone/70">
              <MapPin className="w-3.5 h-3.5 text-gold-500" />
              <span>Where are you departing from?</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {departures.map((dep) => (
                <button
                  key={dep}
                  onClick={() => setDeparture(dep)}
                  className={`px-4 py-2 rounded-full text-xs font-mono border transition-all duration-200 ${
                    departure === dep
                      ? "bg-safari-night border-safari-night text-white"
                      : "border-safari-sand/80 text-safari-stone hover:border-safari-night/50 hover:text-safari-night"
                  }`}
                >
                  {dep}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Duration */}
          <div className="space-y-3 pt-5 border-t border-safari-sand/50">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-safari-stone/70">
              <Clock className="w-3.5 h-3.5 text-gold-500" />
              <span>How many days do you have?</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {durations.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDuration(d.value)}
                  className={`px-4 py-2 rounded-full text-xs font-mono border transition-all duration-200 ${
                    duration === d.value
                      ? "bg-safari-night border-safari-night text-white"
                      : "border-safari-sand/80 text-safari-stone hover:border-safari-night/50 hover:text-safari-night"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-5 border-t border-safari-sand/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-safari-stone/60 font-light max-w-xs leading-relaxed">
              Continue with two more questions on the next page — we&rsquo;ll show your matched itineraries
              instantly.
            </p>
            <Link
              href={finderUrl}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded text-xs font-mono uppercase tracking-wider transition-all duration-200 shrink-0 ${
                isReady
                  ? "bg-safari-night text-white hover:bg-safari-dark"
                  : "bg-safari-sand/40 text-safari-stone/60 border border-safari-sand/80"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {isReady ? "Find My Safari" : "Start the Finder"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Alternative: skip to personalized enquiry */}
        <div className="mt-5 text-center text-xs text-safari-stone/60 font-light">
          Prefer to talk it through?{" "}
          <Link href="/contact" className="text-gold-700 hover:underline font-medium">
            Speak directly with a safari director →
          </Link>
        </div>
      </div>
    </section>
  );
};
