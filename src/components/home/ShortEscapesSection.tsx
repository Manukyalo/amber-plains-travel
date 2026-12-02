import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import { SafariPackage } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ShortEscapesSectionProps {
  packages: SafariPackage[];
}

/**
 * Short Safari Escapes — highlights packages ≤5 days.
 * Horizontal scroll-friendly row layout. Editorial feel.
 */
export const ShortEscapesSection: React.FC<ShortEscapesSectionProps> = ({ packages }) => {
  const shortPackages = packages.filter((p) => p.durationDays <= 5);

  if (shortPackages.length === 0) return null;

  return (
    <section className="py-20 lg:py-24 bg-safari-cream text-safari-night border-t border-safari-sand/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
          <div>
            <SectionHeading
              eyebrow="Short Safari Escapes"
              title="A Taste of East Africa"
              description="Luxury safari experiences from 2 to 5 days — perfect alongside a coastal stay or as a standalone escape from Mombasa."
              align="left"
              theme="light"
              className="mb-0"
            />
          </div>
          <Link
            href="/safaris?duration=short"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-safari-night/70 hover:text-safari-night border-b border-safari-night/30 hover:border-safari-night transition-colors pb-0.5"
          >
            All Short Escapes <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shortPackages.slice(0, 3).map((pkg) => (
            <article
              key={pkg.id}
              className="group bg-white rounded overflow-hidden border border-safari-sand/60 shadow-editorial hover:shadow-luxury transition-shadow duration-300"
            >
              {/* Compact image */}
              <div className="relative h-48 overflow-hidden bg-safari-dark">
                <Image
                  src={pkg.heroImage}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-safari-night/70 to-transparent" />

                {/* Duration badge */}
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-safari-night/90 backdrop-blur-md border border-white/10 text-white text-[10px] font-mono tracking-wider">
                  <Clock className="w-3 h-3 text-gold-400" />
                  <span>{pkg.durationDays} Days</span>
                </div>

                {/* Departure note */}
                <div className="absolute bottom-3 right-3 text-[9px] font-mono text-safari-sand/80 bg-safari-night/80 px-2 py-1 rounded">
                  From {pkg.startLocation.split(" ")[0]}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="font-serif text-lg text-safari-night font-normal group-hover:text-gold-600 transition-colors leading-snug">
                  {pkg.title}
                </h3>
                <p className="text-xs font-light text-safari-stone/85 leading-relaxed line-clamp-2">
                  {pkg.curatorNote}
                </p>

                <div className="pt-3 border-t border-safari-sand/50 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase font-mono text-safari-stone/60 tracking-wider block">
                      From
                    </span>
                    <span className="font-serif text-base text-gold-600 font-normal">
                      ${pkg.pricing.indicativeUsd.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-safari-stone/60 font-light"> / guest</span>
                  </div>
                  <Link
                    href={`/safaris/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold-600 hover:text-gold-700 group-hover:translate-x-0.5 transition-transform"
                  >
                    Itinerary <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
