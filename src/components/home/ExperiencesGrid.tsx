import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Experience } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ExperiencesGridProps {
  experiences: Experience[];
}

/**
 * Editorial experience-discovery section.
 * First experience: full-width cinematic card.
 * Remaining: 3-col grid of image-led editorial cards.
 */
export const ExperiencesGrid: React.FC<ExperiencesGridProps> = ({ experiences }) => {
  const [hero, ...rest] = experiences;

  return (
    <section className="py-20 lg:py-28 bg-safari-night text-white border-t border-safari-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-6">
          <SectionHeading
            eyebrow="Travel by Experience"
            title="Curated Ways to Move Through the Wild"
            description="Every traveler carries a different hunger. These are the distinct styles we choreograph across Kenya's ecosystems."
            align="left"
            theme="dark"
            className="mb-0"
          />
          <Link
            href="/experiences"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-safari-sand/70 hover:text-white border-b border-safari-sand/20 hover:border-white/40 transition-colors pb-0.5"
          >
            All Experiences <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Hero experience — full-width cinematic card */}
        {hero && (
          <Link
            href={`/experiences/${hero.slug}`}
            className="group relative flex flex-col justify-end h-72 sm:h-96 lg:h-[420px] rounded overflow-hidden mb-5 shadow-luxury border border-safari-border hover:border-gold-400/40 transition-colors"
          >
            <Image
              src={hero.heroImage}
              alt={hero.title}
              fill
              priority
              sizes="100vw"
              className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out brightness-[0.6] group-hover:brightness-[0.5]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-safari-night/95 via-safari-night/60 to-transparent" />

            <div className="relative z-10 p-7 lg:p-10 max-w-2xl space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gold-400 block">
                Signature Experience
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal group-hover:text-gold-200 transition-colors leading-tight">
                {hero.title}
              </h3>
              <p className="text-sm font-light text-safari-sand/80 leading-relaxed max-w-md line-clamp-2">
                {hero.tagline}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-400 group-hover:gap-3 transition-all pt-1">
                Explore Experience <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        )}

        {/* Remaining experiences — 3-col grid */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((exp) => (
              <Link
                key={exp.id}
                href={`/experiences/${exp.slug}`}
                className="group relative flex flex-col justify-end h-56 sm:h-64 rounded overflow-hidden border border-safari-border hover:border-gold-400/40 transition-colors shadow-luxury"
              >
                <Image
                  src={exp.heroImage}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out brightness-[0.6] group-hover:brightness-[0.5]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-safari-night/95 via-safari-night/50 to-transparent" />

                <div className="relative z-10 p-6 space-y-2">
                  <h3 className="font-serif text-xl text-white font-normal group-hover:text-gold-200 transition-colors leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-xs font-light text-safari-sand/70 line-clamp-2 leading-relaxed">
                    {exp.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {exp.suitableFor.slice(0, 2).map((s, i) => (
                      <span
                        key={i}
                        className="text-[10px] text-safari-sand/60 bg-white/8 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
