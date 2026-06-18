"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getStrapiImageUrl } from "@/lib/strapi";

interface HighlightItem {
  id: number;
  attributes: {
    title: string;
    image: {
      data: {
        attributes: {
          url: string;
          width: number;
          height: number;
        };
      };
    };
    sort_order: number;
  };
}

interface HighlightsProps {
  highlights: HighlightItem[];
}

export default function Highlights({ highlights }: HighlightsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-luxury-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-center mb-12 text-luxury-black">
          Trending <span className="text-luxury-gold">Highlights</span>
        </h2>

        <div className="relative">
          {/* Scroll buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden sm:flex items-center justify-center w-12 h-12 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-white rounded-full shadow-luxury transition-all duration-200"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden sm:flex items-center justify-center w-12 h-12 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-white rounded-full shadow-luxury transition-all duration-200"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>

          {/* Scrollable container */}
          <div
            ref={scrollRef}
            className="highlights-scroll flex gap-6 sm:gap-8 overflow-x-auto px-4 sm:px-16 pb-4"
          >
            {highlights.map((highlight) => {
              const imageUrl = highlight.attributes.image?.data?.attributes?.url;
              const imageWidth =
                highlight.attributes.image?.data?.attributes?.width || 300;
              const imageHeight =
                highlight.attributes.image?.data?.attributes?.height || 300;

              return (
                <div
                  key={highlight.id}
                  className="flex-shrink-0 flex flex-col items-center gap-3"
                >
                  {/* Circular image with gold border */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-luxury-gold overflow-hidden shadow-luxury-md hover:shadow-luxury-lg transition-shadow duration-300 flex-shrink-0">
                    {imageUrl && (
                      <Image
                        src={imageUrl}
                        alt={highlight.attributes.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 96px, 112px"
                        priority
                      />
                    )}
                  </div>

                  {/* Title */}
                  <p className="text-sm sm:text-base font-serif text-center text-luxury-black max-w-24 truncate px-1">
                    {highlight.attributes.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
