"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES, SITE_INFO } from "@/data/dqrs";

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured departmental banners"
      className="group relative w-full overflow-hidden"
    >
      {/* Semantic H1 preserved for accessibility/SEO without overlaying visible HTML text on poster artwork */}
      <h1 className="sr-only">
        {SITE_INFO.fullName} ({SITE_INFO.shortName}) — {SITE_INFO.collegeName}
      </h1>

      {/* Full-bleed edge-to-edge stage: naturally scaling width: 100%; height: auto (exact 2:1 ratio, zero side gaps or cropping) */}
      <div className="relative grid w-full">
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${HERO_SLIDES.length}: ${s.title}`}
            aria-hidden={idx !== current}
            className={`col-start-1 row-start-1 w-full transition-opacity duration-700 ease-in-out ${
              idx === current
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={s.image}
              alt={s.imageAlt}
              width={1774}
              height={887}
              loading={idx === 0 ? "eager" : "lazy"}
              decoding="async"
              className="block w-full h-auto select-none"
            />
          </div>
        ))}

        {/* Subtle mid-left / mid-right navigation arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0f1729]/45 hover:bg-[#0f1729]/75 text-white backdrop-blur-sm border border-white/20 shadow-sm inline-flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0f1729]/45 hover:bg-[#0f1729]/75 text-white backdrop-blur-sm border border-white/20 shadow-sm inline-flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        </button>

        {/* Minimal centered bottom indicators + compact pause/play control */}
        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-[#0f1729]/55 backdrop-blur-md border border-white/15 px-3 py-1.5 shadow-md">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Hero slides"
          >
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === current}
                aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  idx === current
                    ? "w-6 bg-[#e7b008]"
                    : "w-2 bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>

          <span aria-hidden="true" className="h-3 w-px bg-white/25 mx-0.5" />

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="w-5 h-5 rounded-full text-white/90 hover:text-[#f59e0b] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
          >
            {paused ? (
              <Play className="w-3 h-3" aria-hidden="true" />
            ) : (
              <Pause className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
