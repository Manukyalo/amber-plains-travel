"use client";

import React from "react";
import Image from "next/image";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#0B0E0C]">
      {/* Full-bleed Edge-to-Edge Golden-Hour Safari Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bechti8810.jpg"
          alt="Wild leopard walking through the East African savanna - Amber Plains Travel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] sm:object-center transition-transform duration-[20000ms] animate-ken-burns will-change-transform"
        />

        {/* Delicate top gradient to keep navigation crisp */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-black/45 via-black/15 to-transparent pointer-events-none" />

        {/* Subtle bottom gradient for clean transition into the next section */}
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#0B0E0C]/60 to-transparent pointer-events-none" />
      </div>

      {/* Quiet Scroll Indicator */}
      <div className="relative z-20 pb-8 sm:pb-10 px-6 sm:px-12 flex items-end justify-end w-full pointer-events-none select-none">
        <div className="hidden md:flex items-end gap-3">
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
