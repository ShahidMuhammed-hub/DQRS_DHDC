"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { GallerySection } from "@/components/GallerySection";
import {
  GALLERY_CATEGORY_TAXONOMY,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/dqrs";

type ActiveCategory = "All" | GalleryCategory;

export function GalleryArchiveClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");

  // Only surface categories that contain authentic photographs (never display empty categories)
  const populatedCategories = GALLERY_CATEGORY_TAXONOMY.filter((cat) =>
    GALLERY_ITEMS.some((item) => item.category === cat)
  );

  const filtered = GALLERY_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    if (!matchesCategory) return false;

    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.caption.toLowerCase().includes(q)
    );
  });

  const handleReset = () => {
    setQuery("");
    setActiveCategory("All");
  };

  return (
    <>
      <div className="bg-white pt-12">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Phase 2A Task 05: Interactive Category Filter Pills (Populated categories only) */}
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={activeCategory === "All"}
                onClick={() => setActiveCategory("All")}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                  activeCategory === "All"
                    ? "bg-[#0f172a] text-white border-[#0f172a]"
                    : "bg-[#f8fafc] text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0f1729]"
                }`}
              >
                All ({GALLERY_ITEMS.length})
              </button>

              {populatedCategories.map((category) => {
                const count = GALLERY_ITEMS.filter(
                  (item) => item.category === category
                ).length;
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                      isSelected
                        ? "bg-[#0f172a] text-white border-[#0f172a]"
                        : "bg-[#f8fafc] text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0f1729]"
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            {/* Combined Live Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gallery moments..."
                aria-label="Search gallery moments"
                className="w-full rounded-full bg-[#f8fafc] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-[#0f1729] placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              />
            </div>
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <GallerySection items={filtered} showViewAllLink={false} />
      ) : (
        <section className="bg-white py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center space-y-4">
              <p className="text-slate-500">
                No gallery items found
                {activeCategory !== "All" ? ` in “${activeCategory}”` : ""}
                {query.trim() ? ` matching “${query.trim()}”` : ""}.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
