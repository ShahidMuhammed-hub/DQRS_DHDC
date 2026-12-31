"use client";

import { useState } from "react";
import { Calendar, Search } from "lucide-react";
import {
  DEPARTMENTAL_INITIATIVES,
  FEATURED_EVENTS,
  PROGRAMME_PILLARS,
  PROGRAMME_SPOTLIGHTS,
} from "@/data/dqrs";

export function EventsArchiveClient() {
  const [tab, setTab] = useState<"events" | "spotlights">("events");
  const [query, setQuery] = useState("");

  const filteredEvents = FEATURED_EVENTS.filter((ev) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q) ||
      ev.label.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* 1. Verified Event Records & Spotlights */}
      <section className="bg-[#f8fafc] py-16 lg:py-24">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Events archive filter"
              className="inline-flex rounded-xl bg-white border border-slate-200 p-1 self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "events"}
                onClick={() => setTab("events")}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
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
                onClick={() => setTab("spotlights")}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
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
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search events..."
                  aria-label="Search departmental events"
                  className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-[#0f1729] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#f59e0b]"
                />
              </div>
            )}
          </div>

          {tab === "events" ? (
            filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((ev) => (
                  <article
                    key={ev.id}
                    className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col"
                  >
                    <div className="bg-[#0f172a] aspect-[4/3] p-4 flex items-center justify-center">
                      <img
                        src={ev.image}
                        alt={ev.alt}
                        className={`w-full h-full ${
                          ev.isPoster
                            ? "object-contain"
                            : "object-cover object-top rounded-lg"
                        }`}
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                          {ev.label}
                        </span>
                        <h2 className="font-display text-xl font-bold text-[#0f1729]">
                          {ev.title}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {ev.description}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <Calendar
                          className="w-4 h-4 text-[#f59e0b]"
                          aria-hidden="true"
                        />
                        <span>{ev.dateNote}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
                No events found matching “{query}”.
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROGRAMME_SPOTLIGHTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200 p-7 space-y-2 shadow-sm"
                >
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                    {item.kicker}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#0f1729]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Phase 2A Task 03: Six Academic Programme Pillars */}
      <section
        id="pillars"
        className="bg-white border-t border-slate-200 py-16 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#0f1729]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729]">
              PROGRAMME CATEGORIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0f1729]">
              Six Academic &amp; Activity Pillars
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              The department organises diverse academic and extracurricular
              programmes to encourage Qur’anic learning and intellectual
              development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {PROGRAMME_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="border-t-2 border-[#e7b008] pt-5 space-y-2"
              >
                <span className="block font-display text-sm font-black text-[#b45309] tracking-wider">
                  {pillar.index}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0f1729]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Phase 2A Task 03: All Nine Departmental Initiatives */}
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
    </>
  );
}
