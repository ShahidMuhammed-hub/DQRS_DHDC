"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FEATURED_EVENTS, PROGRAMME_SPOTLIGHTS } from "@/data/dqrs";

export function NewsEventsSection() {
  const [index, setIndex] = useState(0);
  const current = FEATURED_EVENTS[index];

  const handlePrev = () =>
    setIndex(
      (prev) => (prev - 1 + FEATURED_EVENTS.length) % FEATURED_EVENTS.length
    );
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % FEATURED_EVENTS.length);

  return (
    <section
      id="events"
      className="bg-[#f8fafc] py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8">
        {/* Minimal Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 border-b border-slate-200/90">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[#e7b008] shrink-0"
              />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">
                STAY UPDATED
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0f1729]">
              News &amp; Events
            </h2>
          </div>

          <Link
            href="/events"
            className="group inline-flex items-center gap-2 self-start sm:self-auto text-sm font-semibold text-[#0f1729] hover:text-[#b45309] underline underline-offset-4 decoration-slate-300 hover:decoration-[#e7b008] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1729] rounded"
          >
            <span>View Full Archive</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Desktop 8/4 Editorial Split: Prominent Slideshow + Balanced Spotlights */}
        <div className="pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left 8 cols: Prominent Featured Event Slideshow */}
          <article className="lg:col-span-8 space-y-5">
            {/* Large Exhibition Stage (Portrait posters preserved uncropped; landscape photos full-bleed) */}
            <div
              className={`relative w-full h-[340px] sm:h-[430px] lg:h-[480px] rounded-2xl overflow-hidden border border-slate-200/90 flex items-center justify-center ${
                current.isPoster
                  ? "bg-gradient-to-b from-slate-100/95 to-slate-200/65 p-3.5 sm:p-5"
                  : "bg-slate-100"
              }`}
            >
              <img
                src={current.image}
                alt={current.alt}
                loading="lazy"
                decoding="async"
                className={
                  current.isPoster
                    ? "h-full w-auto max-w-full object-contain rounded-lg shadow-[0_12px_32px_-12px_rgba(15,23,41,0.22)]"
                    : "w-full h-full object-cover object-[50%_20%]"
                }
              />
            </div>

            {/* Metadata + Inline Slideshow Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
                <span className="text-[#b45309]">{current.label}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Calendar
                    className="w-3.5 h-3.5 text-[#b45309]"
                    aria-hidden="true"
                  />
                  {current.dateNote}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Featured events"
                >
                  {FEATURED_EVENTS.map((ev, i) => (
                    <button
                      key={ev.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`View event ${i + 1}: ${ev.title}`}
                      onClick={() => setIndex(i)}
                      className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                        i === index
                          ? "w-6 bg-[#0f1729]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {index + 1} / {FEATURED_EVENTS.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous featured event"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#0f1729] text-[#0f1729] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next featured event"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#0f1729] text-[#0f1729] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Event Title & Concise Description */}
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#0f1729] leading-snug">
                {current.title}
              </h3>
              <p className="max-w-[62ch] text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {current.description}
              </p>
            </div>
          </article>

          {/* Right 4 cols: Balanced Programme Spotlights (3-col on tablet, vertical rail on desktop) */}
          <aside className="lg:col-span-4 lg:border-l lg:border-slate-200/90 lg:pl-8 xl:pl-10 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
              Programme Spotlights
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6 lg:gap-0 lg:divide-y lg:divide-slate-200/80">
              {PROGRAMME_SPOTLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="pt-4 border-t border-slate-200/80 first:pt-0 first:border-t-0 md:pt-0 md:border-t-0 lg:py-4 lg:first:pt-0 lg:last:pb-0"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
                    {item.kicker}
                  </span>
                  <h4 className="font-display text-base font-semibold text-[#0f1729] mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/events"
                className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729] hover:text-[#b45309] transition-colors"
              >
                <span>View Events Archive</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#programmes"
                className="text-xs font-medium text-slate-500 hover:text-[#0f1729] transition-colors"
              >
                All 9 initiatives
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
