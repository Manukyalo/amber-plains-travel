"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, ArrowRight, MapPin } from "lucide-react";
import { GalleryItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { Button } from "@/components/ui/Button";

interface CuratedGalleryPreviewProps {
  items: GalleryItem[];
}

/**
 * "The African Light" visual destination explorer.
 * Editorial asymmetric masonry grid with always-visible location tags
 * and accessible keyboard-navigable Lightbox.
 */
export const CuratedGalleryPreview: React.FC<CuratedGalleryPreviewProps> = ({ items }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const displayItems = items.slice(0, 6);

  const handleOpenLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 lg:py-28 bg-safari-night text-white border-t border-safari-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="Visual Destination Explorer"
            title="The African Light"
            description="Field dispatches captured through the viewfinders of our KPSGA naturalists and expedition directors across Kenya."
            align="left"
            theme="dark"
            className="mb-0"
          />

          <div className="shrink-0">
            <Button
              href="/gallery"
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Enter Full Gallery
            </Button>
          </div>
        </div>

        {/* Editorial Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {displayItems.map((item, idx) => {
            // Item 0 & Item 3 span wider for editorial rhythm
            const colSpanClass =
              idx === 0
                ? "lg:col-span-7 h-80 sm:h-96"
                : idx === 1
                  ? "lg:col-span-5 h-80 sm:h-96"
                  : idx === 2 || idx === 3
                    ? "lg:col-span-6 h-72 sm:h-80"
                    : "lg:col-span-6 h-72 sm:h-80";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenLightbox(idx)}
                className={`group relative rounded overflow-hidden cursor-pointer bg-safari-card border border-safari-border hover:border-gold-400/50 transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${colSpanClass}`}
                aria-label={`View ${item.title} (${item.location}) in full screen`}
              >
                <Image
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.location}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.85] group-hover:brightness-[0.72]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-safari-night/90 via-safari-night/20 to-transparent" />

                {/* Top-right expand indicator */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white opacity-75 group-hover:opacity-100 group-hover:bg-gold-400 group-hover:text-safari-night transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom caption — always legible */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-gold-400 mb-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-safari-sand/75 font-light mt-1 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox */}
      <Lightbox
        items={displayItems}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentIndex}
      />
    </section>
  );
};
