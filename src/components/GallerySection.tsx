"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/dqrs";

interface GallerySectionProps {
  items?: GalleryItem[];
  showViewAllLink?: boolean;
}

export function GallerySection({
  items = GALLERY_ITEMS,
  showViewAllLink = true,
}: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#0f1729]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729]">
              MOMENTS &amp; MEMORIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f1729]">
              Life at <span className="gold-text-gradient">DQRS.</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              A visual record of departmental learning, academic programmes,
              conferences, competitions, student activities and scholarly
              gatherings.
            </p>
          </div>

          {showViewAllLink && (
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 self-start md:self-auto text-sm font-bold text-[#0f1729] hover:text-[#b45309] transition-colors"
            >
              <span>Open Full Visual Archive</span>
              <ArrowRight
                className="w-4 h-4 text-[#e7b008] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        {/* COR-02: Orientation-matched asymmetric 7/5 editorial grid (landscape in col-span-7, portrait in col-span-5 with natural aspect ratios & top focal crop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {items.map((item) => {
            const isPortrait = item.orientation === "portrait";
            const spanClass = isPortrait ? "md:col-span-5" : "md:col-span-7";
            const aspectClass = isPortrait
              ? "aspect-[4/5] md:aspect-auto md:h-[400px] lg:h-[440px]"
              : "aspect-[4/3] md:aspect-auto md:h-[400px] lg:h-[440px]";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(items.findIndex((x) => x.id === item.id))}
                aria-label={`Open ${item.title} in image viewer`}
                className={`group relative ${spanClass} ${aspectClass} rounded-2xl overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] focus-visible:ring-offset-2`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/85 via-[#020617]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#f59e0b]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal (z-[100]) */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activeItem.title}`}
          className="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="max-w-site mx-auto w-full flex items-center justify-between text-white">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              {activeIndex + 1} / {items.length} · {activeItem.category}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous gallery image"
              className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>

            <img
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[70vh] max-w-[85vw] object-contain rounded-xl shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
              aria-label="Next gallery image"
              className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="max-w-2xl mx-auto text-center space-y-1">
            <h3 className="font-display text-lg font-bold text-white">
              {activeItem.title}
            </h3>
            <p className="text-sm text-slate-300">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
