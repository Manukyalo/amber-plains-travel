import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Destination } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface DestinationsDiscoveryProps {
  destinations: Destination[];
}

/**
 * Editorial destination discovery section.
 * Layout: one large featured card (left) + 3 stacked smaller cards (right),
 * collapsing to a 2-col grid on tablet and single-col on mobile.
 */
export const DestinationsDiscovery: React.FC<DestinationsDiscoveryProps> = ({ destinations }) => {
  const [featured, ...rest] = destinations;

  return (
    <section className="py-20 lg:py-28 bg-safari-cream text-safari-night">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-6">
          <SectionHeading
            eyebrow="Explore East Africa"
            title="Sanctuaries & Territories"
            description="Four distinct wilderness ecosystems — from the red volcanic earth of Tsavo to the coral-fringed Indian Ocean."
            align="left"
            theme="light"
            className="mb-0"
          />
          <Link
            href="/destinations"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-safari-night/70 hover:text-safari-night border-b border-safari-night/30 hover:border-safari-night transition-colors pb-0.5"
          >
            All Destinations <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Editorial asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured / large card */}
          {featured && (
            <Link
              href={`/destinations/${featured.slug}`}
              className="group lg:col-span-7 relative h-[460px] lg:h-[580px] rounded overflow-hidden flex flex-col justify-end p-7 lg:p-10 bg-safari-night shadow-luxury"
            >
              <Image
                src={featured.heroImage}
                alt={featured.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out brightness-[0.65] group-hover:brightness-[0.55]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-safari-night via-safari-night/50 to-transparent" />

              <div className="relative z-10">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-400 block mb-2">
                  {featured.region}
                </span>
                <h3 className="font-serif text-3xl lg:text-4xl text-white font-normal group-hover:text-gold-200 transition-colors leading-tight">
                  {featured.name}
                </h3>
                <p className="text-sm text-safari-sand/80 font-light mt-2 max-w-sm leading-relaxed line-clamp-2">
                  {featured.tagline}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-400 group-hover:gap-3 transition-all">
                  <span>Discover Tsavo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          )}

          {/* Stacked smaller cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {rest.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group relative h-[180px] lg:h-auto lg:flex-1 rounded overflow-hidden flex flex-col justify-end p-5 bg-safari-night shadow-luxury"
                style={{ minHeight: "160px" }}
              >
                <Image
                  src={dest.heroImage}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out brightness-[0.65] group-hover:brightness-[0.55]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-safari-night/95 via-safari-night/40 to-transparent" />

                <div className="relative z-10">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gold-400 block mb-1">
                    {dest.region}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg text-white font-normal group-hover:text-gold-200 transition-colors">
                      {dest.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                  </div>
                  <p className="text-[11px] text-safari-sand/70 font-light mt-1 line-clamp-1 leading-relaxed">
                    {dest.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
