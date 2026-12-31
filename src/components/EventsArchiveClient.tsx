"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Expand, Search } from "lucide-react";
import {
  DEPARTMENTAL_INITIATIVES,
  FEATURED_EVENTS,
  GALLERY_PROGRAMS,
  PROGRAMME_SPOTLIGHTS,
} from "@/data/dqrs";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

export function EventsArchiveClient() {
  const [tab, setTab] = useState<"events" | "spotlights">("events");
  const [query, setQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredEvents = FEATURED_EVENTS.filter((ev) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q) ||
      ev.label.toLowerCase().includes(q)
    );
  });

  const lightboxItems: LightboxImageItem[] = filteredEvents.map((ev) => ({
    id: ev.id,
    src: ev.image,
    alt: ev.alt,
    title: ev.title,
  }));

  return (
    <>
      {/* 1. Full-Bleed Portrait-First Editorial Events Gallery & Programme Spotlights */}
      <section className="bg-[#f8fafc] py-14 sm:py-16 lg:py-20">
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Events archive filter"
              className="inline-flex rounded-xl bg-white border border-slate-200/90 p-1 self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "events"}
                onClick={() => setTab("events")}
                className={`px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                  tab === "events"
                    ? "bg-[#0f172a] text-white"
                    : "text-slate-600 hover:text-[#0f1729]"
                }`}
              >
                Featured Events ({FEATURED_EVENTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "spotlights"}
                onClick={() => {
                  setTab("spotlights");
                  setLightboxIndex(null);
                }}
                className={`px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                  tab === "spotlights"
                    ? "bg-[#0f172a] text-white"
                    : "text-slate-600 hover:text-[#0f1729]"
                }`}
              >
                Programme Spotlights ({PROGRAMME_SPOTLIGHTS.length})
              </button>
            </div>

            {tab === "events" && (
              <div className="relative w-full md:w-80">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setLightboxIndex(null);
                  }}
                  placeholder="Search events..."
                  aria-label="Search departmental events"
                  className="w-full rounded-xl bg-white border border-slate-200/90 pl-10 pr-4 py-2.5 text-sm text-[#0f1729] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#f59e0b]"
                />
              </div>
            )}
          </div>

          {tab === "events" ? (
            filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                {filteredEvents.map((ev, idx) => {
                  const galleryProgramSlug =
                    ev.galleryProgramSlug &&
                    GALLERY_PROGRAMS.some(
                      (program) => program.slug === ev.galleryProgramSlug
                    )
                      ? ev.galleryProgramSlug
                      : undefined;
                  const cardContent = (
                    <>
                      {/* Uniform 3:4 full-bleed frame — 100% width & height object-cover with zero padding or empty space */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={ev.image}
                          alt={ev.alt}
                          loading="lazy"
                          decoding="async"
                          className={`block w-full h-full object-cover ${
                            ev.isPoster ? "object-center" : "object-[50%_25%]"
                          } motion-safe:transition-transform duration-300 motion-safe:group-hover:scale-[1.02]`}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0f1729]/65 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200"
                        >
                          {galleryProgramSlug ? (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          ) : (
                            <Expand className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </div>

                      <div className="px-5 py-4 sm:py-5 border-t border-slate-200/80 bg-white flex-1 flex items-start w-full">
                        <h2 className="font-display text-lg sm:text-[19px] font-bold tracking-[-0.015em] leading-snug text-[#0f1729] group-hover:text-[#b45309] transition-colors">
                          {ev.title}
                        </h2>
                      </div>
                    </>
                  );

                  return (
                    <article
                      key={ev.id}
                      className="group rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-md overflow-hidden flex flex-col transition-all duration-200"
                    >
                      {galleryProgramSlug ? (
                        <Link
                          href={`/gallery?program=${encodeURIComponent(galleryProgramSlug)}`}
                          scroll={false}
                          aria-label={`View ${ev.title} programme photographs in Gallery`}
                          className="text-left flex flex-col flex-1 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f59e0b]"
                        >
                          {cardContent}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Open full image for ${ev.title}`}
                          className="text-left flex flex-col flex-1 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f59e0b]"
                        >
                          {cardContent}
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                No events found matching “{query}”.
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {PROGRAMME_SPOTLIGHTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl bg-white border border-slate-200/90 border-t-2 border-t-[#e7b008] px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-center"
                >
                  <h2 className="font-display text-lg sm:text-[19px] font-bold tracking-[-0.015em] leading-snug text-[#0f1729]">
                    {item.title}
                  </h2>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Phase 2A Task 03: All Nine Departmental Initiatives */}
      <section
        id="initiatives"
        className="bg-[#f8fafc] border-t border-slate-200 py-16 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#0f1729]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729]">
              MAJOR DEPARTMENTAL INITIATIVES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0f1729]">
              Nine Departmental Platforms
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Dedicated student and scholarly initiatives sustaining Qur’anic
              recitation, academic competition, research dialogue and talent
              development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {DEPARTMENTAL_INITIATIVES.map((item) => (
              <article
                key={item.index}
                className="p-6 border-b border-slate-200 lg:odd:border-r-0 sm:border-r sm:last:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 flex items-baseline gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <span className="font-display text-lg font-black text-[#e7b008] shrink-0">
                  {item.index}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#0f1729]">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 mt-1 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
