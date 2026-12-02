"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0B0E0C]">
      {/* Full-bleed Edge-to-Edge Golden-Hour Safari Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bechti8810.jpg"
          alt="Wild leopard resting in the East African savanna trees - Amber Plains Travel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] sm:object-center transition-transform duration-[20000ms] animate-ken-burns will-change-transform"
        />

        {/* Delicate top gradient to keep navigation crisp */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/55 via-black/20 to-transparent pointer-events-none" />

        {/* Warm bottom gradient preserving the sunlit golden tone while ensuring legibility */}
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-[#0B0E0C] via-[#0B0E0C]/45 to-transparent pointer-events-none" />
      </div>

      {/* Spacer to balance vertical centering */}
      <div className="h-24 sm:h-28" />

      {/* Main Editorial Headline & Actions */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center max-w-6xl mx-auto my-auto space-y-6 sm:space-y-8">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-gold-300 text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] animate-headline-fade">
          <Compass className="w-3.5 h-3.5 text-gold-400" />
          Mombasa · Tsavo · Amboseli · Maasai Mara
        </span>

        <h1 className="font-serif font-light text-white text-[clamp(3.2rem,8vw,7.2rem)] leading-[0.98] tracking-normal text-center select-none animate-headline-fade drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
          Where the Coast
          <br />
          Meets the Wild
        </h1>

        <p className="font-serif text-sm sm:text-lg text-white/90 font-light tracking-wide text-center drop-shadow-sm max-w-xl">
          Bespoke East African wilderness expeditions, guided with quiet precision.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
          <Link
            href="#amber-collection"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-terracotta hover:bg-terracotta-hover text-white text-xs sm:text-sm font-sans font-medium px-7 py-3.5 rounded-[3px] transition-all shadow-luxury"
          >
            <span>Explore The Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/safaris/journey-finder"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/25 hover:border-gold-400/70 text-white text-xs sm:text-sm font-sans font-normal px-7 py-3.5 rounded-[3px] transition-all"
          >
            <span>Amber Journey Finder</span>
          </Link>
        </div>
      </div>

      {/* Bottom Credentials Strip & Animated Scroll Line */}
      <div className="relative z-20 pb-8 sm:pb-10 px-6 sm:px-12 flex items-center justify-center w-full">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-white/65">
          <span>Private 4x4 Cruisers</span>
          <span className="text-gold-400/70">·</span>
          <span>KPSGA Gold Guides</span>
          <span className="text-gold-400/70">·</span>
          <span>KATO Bonded</span>
          <span className="text-gold-400/70 hidden sm:inline">·</span>
          <span className="hidden sm:inline">Est. Mombasa 2014</span>
        </div>

        {/* Quiet Details: Fine Geometric Line-Art Motif & 1px Animated Scroll Line */}
        <div className="absolute right-6 sm:right-12 bottom-7 sm:bottom-9 hidden md:flex items-end gap-3 pointer-events-none select-none">
          <div className="opacity-25 text-white pb-0.5" aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="14"
                cy="14"
                r="13"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="2 2"
              />
              <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="0.75" />
              <line x1="14" y1="1" x2="14" y2="27" stroke="currentColor" strokeWidth="0.75" />
              <line x1="1" y1="14" x2="27" y2="14" stroke="currentColor" strokeWidth="0.75" />
            </svg>
          </div>

          <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
            <span className="text-[9px] font-sans tracking-widest text-white/50 uppercase">
              Scroll
            </span>
            <div className="w-[1px] h-10 bg-white/70 animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
};
