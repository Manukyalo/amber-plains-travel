import React from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Seasonal Travel Intelligence — statically sourced, editorially presented.
 * Based on verified East Africa seasonal patterns.
 * Clearly distinguished as general guidance, not guaranteed wildlife sightings.
 */

interface SeasonEntry {
  month: string;
  short: string;
  highlights: string[];
  migration?: boolean;
  recommended: boolean;
}

const seasons: SeasonEntry[] = [
  { month: "Jan", short: "High", highlights: ["Clear skies", "Amboseli tuskers"], migration: false, recommended: true },
  { month: "Feb", short: "High", highlights: ["Calving season Amboseli", "Warm & dry coast"], migration: false, recommended: true },
  { month: "Mar", short: "Green", highlights: ["Long rains begin", "Lush landscapes", "Birding peak"], migration: false, recommended: false },
  { month: "Apr", short: "Green", highlights: ["Long rains peak", "Fewer crowds", "Best rates"], migration: false, recommended: false },
  { month: "May", short: "Green", highlights: ["Rains ease", "Dramatic skies", "Value season"], migration: false, recommended: false },
  { month: "Jun", short: "High", highlights: ["Dry season begins", "Mara fills", "Great Migration build"], migration: true, recommended: true },
  { month: "Jul", short: "Peak", highlights: ["Great Migration river crossings", "Peak predator activity"], migration: true, recommended: true },
  { month: "Aug", short: "Peak", highlights: ["Mass river crossings", "Best big cat action"], migration: true, recommended: true },
  { month: "Sep", short: "Peak", highlights: ["Mara herds peak", "Stunning light", "Busy season"], migration: true, recommended: true },
  { month: "Oct", short: "High", highlights: ["Herds return south", "Short rains start", "Quieter"], migration: true, recommended: true },
  { month: "Nov", short: "Green", highlights: ["Short rains", "Green landscapes", "Value season"], migration: false, recommended: false },
  { month: "Dec", short: "Peak", highlights: ["Christmas safaris", "Amboseli clear skies", "Coast peak"], migration: false, recommended: true },
];

const seasonColors: Record<string, string> = {
  Peak: "bg-gold-400 text-safari-night",
  High: "bg-gold-200 text-safari-night",
  Green: "bg-emerald-700/40 text-emerald-200",
};

export const SeasonalIntelligence: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-safari-night text-white border-t border-safari-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-6">
          <SectionHeading
            eyebrow="Seasonal Travel Intelligence"
            title="When to Experience East Africa"
            description="A guide to Kenya's wildlife seasons, migration patterns, and optimal travel windows — across all our destinations."
            align="left"
            theme="dark"
            className="mb-0"
          />
          <Link
            href="/seasonal"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-safari-sand/70 hover:text-white border-b border-safari-sand/20 hover:border-white/40 pb-0.5 transition-colors"
          >
            Full Calendar <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Migration indicator legend */}
        <div className="flex flex-wrap items-center gap-5 mb-8 text-xs font-mono text-safari-sand/60">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gold-400 inline-block" /> Peak Season
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gold-200 inline-block" /> High Season
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-700/80 inline-block" /> Green Season (Value)
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[16px] leading-none">🦌</span> Great Migration Period
          </span>
        </div>

        {/* Month cards */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {seasons.map((s) => (
            <div
              key={s.month}
              className={`group relative rounded p-3 border transition-all duration-200 cursor-default
                ${s.recommended
                  ? "border-safari-border hover:border-gold-400/50 bg-safari-card"
                  : "border-safari-border/40 bg-safari-dark/40 opacity-70"
                }`}
            >
              {/* Month header */}
              <div className="flex items-start justify-between mb-2">
                <span className="font-mono text-sm font-semibold text-white">{s.month}</span>
                {s.migration && (
                  <span title="Great Migration period" className="text-[13px] leading-none" aria-label="Great Migration">
                    🦌
                  </span>
                )}
              </div>

              {/* Season badge */}
              <span
                className={`text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded inline-block ${seasonColors[s.short]}`}
              >
                {s.short}
              </span>

              {/* Hover tooltip with highlights */}
              <div className="absolute z-20 bottom-full left-0 mb-2 w-44 bg-safari-night border border-safari-border rounded p-3 shadow-luxury opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 text-left hidden sm:block">
                <span className="text-[9px] font-mono uppercase text-gold-400 tracking-widest block mb-1.5">
                  {s.month} Highlights
                </span>
                <ul className="space-y-1">
                  {s.highlights.map((h, i) => (
                    <li key={i} className="text-[10px] text-safari-sand/80 font-light flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile highlights list for the top recommended months */}
        <div className="mt-8 sm:hidden space-y-3">
          {seasons
            .filter((s) => s.recommended)
            .slice(0, 4)
            .map((s) => (
              <div key={s.month} className="flex gap-3 items-start text-xs text-safari-sand/80 font-light">
                <span className="font-mono font-semibold text-white w-7 shrink-0">{s.month}</span>
                <span>{s.highlights.join(" · ")}</span>
              </div>
            ))}
        </div>

        {/* Disclaimer — clearly separating guidance from guarantees */}
        <div className="mt-8 flex items-start gap-2.5 p-4 rounded bg-safari-card/50 border border-safari-border/60 text-xs text-safari-sand/60 font-light leading-relaxed">
          <Info className="w-4 h-4 text-gold-400/70 shrink-0 mt-0.5" />
          <p>
            Seasonal guidance is based on historical patterns for Kenya&rsquo;s national parks and
            conservancies. Wildlife sightings — including migration crossings — are dependent on
            natural variability and cannot be guaranteed. Our safari directors will advise on the
            most current conditions for your travel dates.
          </p>
        </div>
      </div>
    </section>
  );
};
