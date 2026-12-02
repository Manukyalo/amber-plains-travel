"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ArrowRight, ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { SafariPackage } from "@/types";

interface AmberCollectionCarouselProps {
  packages: SafariPackage[];
}

// Derive category labels from real experienceTypes in the data
const ALL_LABEL = "All Expeditions";

export const AmberCollectionCarousel: React.FC<AmberCollectionCarouselProps> = ({ packages }) => {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_LABEL);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Build category list from actual data — no invented categories
  const categories = [
    ALL_LABEL,
    ...Array.from(new Set(packages.flatMap((p) => p.experienceTypes))).sort(),
  ];

  const filtered =
    activeCategory === ALL_LABEL
      ? packages
      : packages.filter((p) => p.experienceTypes.includes(activeCategory));

  // Reset to first card when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setTranslateX(0);
  }, [activeCategory]);

  // Cards visible: 3 on desktop, 2 on tablet, 1 on mobile (handled via CSS)
  const totalCards = filtered.length;
  const canGoBack = currentIndex > 0;
  const canGoForward = currentIndex < totalCards - 1;

  const goTo = useCallback(
    (idx: number) => {
      setCurrentIndex(Math.max(0, Math.min(idx, totalCards - 1)));
    },
    [totalCards]
  );

  // Touch / mouse drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    trackRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setTranslateX(e.clientX - startX);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (translateX < -60 && canGoForward) goTo(currentIndex + 1);
    else if (translateX > 60 && canGoBack) goTo(currentIndex - 1);
    setTranslateX(0);
  };

  return (
    <section className="py-20 lg:py-28 bg-safari-night text-white relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-400/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-400 block mb-3">
              The Amber Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
              Curated Luxury Safari Expeditions
            </h2>
            <p className="mt-3 text-sm font-light text-safari-sand/70 leading-relaxed">
              Meticulously choreographed private safaris departing directly from the Kenyan coast —
              each one built around your time, style, and wildlife ambitions.
            </p>
          </div>

          {/* Nav arrows (desktop) */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={() => goTo(currentIndex - 1)}
              disabled={!canGoBack}
              aria-label="Previous safari"
              className="w-10 h-10 rounded-full border border-safari-border flex items-center justify-center text-white/60 hover:text-white hover:border-gold-400/60 disabled:opacity-25 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => goTo(currentIndex + 1)}
              disabled={!canGoForward}
              aria-label="Next safari"
              className="w-10 h-10 rounded-full border border-safari-border flex items-center justify-center text-white/60 hover:text-white hover:border-gold-400/60 disabled:opacity-25 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <Link
              href="/safaris"
              className="ml-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
            >
              All Safaris <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category filter pills — derived from real data */}
        <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gold-400 border-gold-400 text-safari-night font-semibold"
                  : "border-safari-border text-safari-sand/70 hover:border-gold-400/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Carousel track */}
        <div className="relative overflow-hidden">
          <div
            ref={trackRef}
            className={`flex gap-6 transition-transform ${isDragging ? "duration-0" : "duration-500"} ease-out cursor-grab active:cursor-grabbing select-none`}
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% / var(--visible) + ${translateX}px - ${currentIndex * 24}px))`,
              // CSS variable for visible cards count
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {filtered.length === 0 ? (
              <div className="w-full text-center py-20 text-safari-sand/50 font-light text-sm">
                No packages in this category yet.
              </div>
            ) : (
              filtered.map((pkg, idx) => (
                <PackageCarouselCard key={pkg.id} pkg={pkg} isActive={idx === currentIndex} />
              ))
            )}
          </div>
        </div>

        {/* Dot indicators */}
        {filtered.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {filtered.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to safari ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "w-8 h-1.5 bg-gold-400"
                    : "w-1.5 h-1.5 bg-safari-border hover:bg-safari-sand/40"
                }`}
              />
            ))}
          </div>
        )}

        {/* Mobile nav + link */}
        <div className="flex items-center justify-between mt-8 md:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => goTo(currentIndex - 1)}
              disabled={!canGoBack}
              aria-label="Previous"
              className="w-9 h-9 rounded-full border border-safari-border flex items-center justify-center text-white/60 hover:text-white disabled:opacity-25"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => goTo(currentIndex + 1)}
              disabled={!canGoForward}
              aria-label="Next"
              className="w-9 h-9 rounded-full border border-safari-border flex items-center justify-center text-white/60 hover:text-white disabled:opacity-25"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <Link
            href="/safaris"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold-400 hover:text-gold-300"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* CSS variable injection for card visibility */}
      <style jsx global>{`
        @media (min-width: 1024px) {
          :root { --visible: 3; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          :root { --visible: 2; }
        }
        @media (max-width: 767px) {
          :root { --visible: 1; }
        }
      `}</style>
    </section>
  );
};

// ─── Individual card ───────────────────────────────────────────────────────────

const PackageCarouselCard: React.FC<{ pkg: SafariPackage; isActive: boolean }> = ({
  pkg,
  isActive,
}) => (
  <article
    className={`flex-none group flex flex-col bg-safari-card border rounded overflow-hidden shadow-luxury transition-all duration-500
      w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]
      ${isActive ? "border-gold-400/40" : "border-safari-border"}`}
  >
    {/* Image */}
    <div className="relative h-56 sm:h-64 overflow-hidden bg-safari-dark shrink-0">
      <Image
        src={pkg.heroImage}
        alt={`${pkg.title} — Kenya luxury safari`}
        fill
        sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-safari-card via-transparent to-transparent opacity-70" />

      {/* Duration badge */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-safari-night/90 backdrop-blur-md border border-white/10 text-white text-[11px] font-mono tracking-wider">
        <Clock className="w-3 h-3 text-gold-400" />
        <span>
          {pkg.durationDays} Days / {pkg.durationDays - 1} Nights
        </span>
      </div>

      {/* Experience type badge */}
      {pkg.experienceTypes[0] && (
        <div className="absolute top-4 right-4 inline-flex items-center px-2.5 py-1 rounded-full bg-gold-400/20 backdrop-blur-md border border-gold-400/40 text-gold-300 text-[10px] font-mono uppercase tracking-widest">
          {pkg.experienceTypes[0]}
        </div>
      )}
    </div>

    {/* Content */}
    <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
      <div>
        {/* Route */}
        <div className="flex items-center gap-1.5 text-gold-400 text-xs font-mono tracking-wider mb-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{pkg.destinations.join(" · ")}</span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-gold-200 transition-colors leading-snug">
          {pkg.title}
        </h3>

        <p className="text-sm font-light text-safari-sand/70 line-clamp-2 mt-2 leading-relaxed">
          {pkg.subtitle}
        </p>

        {/* Experience category tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pkg.experienceTypes.map((type, i) => (
            <span
              key={i}
              className="text-[10px] text-safari-sand/70 bg-white/5 border border-white/8 px-2 py-0.5 rounded"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-safari-border/60 flex items-center justify-between">
        <div>
          <span className="block text-[10px] uppercase font-mono text-safari-sand/50 tracking-wider">
            From
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="font-serif text-lg text-gold-400">
              ${pkg.pricing.indicativeUsd.toLocaleString()}
            </span>
            <span className="text-xs font-sans text-safari-sand/50 font-light">/ guest</span>
          </div>
        </div>

        <Link
          href={`/safaris/${pkg.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold-400 hover:text-gold-300 group-hover:translate-x-0.5 transition-transform"
          aria-label={`Explore ${pkg.title} itinerary`}
        >
          Explore Journey <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  </article>
);
