"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import {
  GallerySection,
  type ResolvedGalleryProgram,
} from "@/components/GallerySection";
import {
  GALLERY_CATEGORY_TAXONOMY,
  GALLERY_ITEMS,
  GALLERY_PROGRAMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/dqrs";

type ActiveCategory = "All" | GalleryCategory;

function buildAllPrograms(): ResolvedGalleryProgram[] {
  const itemsById = new Map(GALLERY_ITEMS.map((item) => [item.id, item]));
  return GALLERY_PROGRAMS.map((program) => ({
    slug: program.slug,
    title: program.title,
    category: program.category,
    items: program.itemIds
      .map((id) => itemsById.get(id))
      .filter((item): item is GalleryItem => Boolean(item)),
  })).filter((program) => program.items.length > 0);
}

const ALL_PROGRAMS = buildAllPrograms();

function GalleryArchiveInner() {
  const searchParams = useSearchParams();
  const requestedProgramSlug = searchParams.get("program")?.trim() ?? "";
  const requestedItemId = searchParams.get("item")?.trim() ?? "";

  const matchedProgram = requestedProgramSlug
    ? ALL_PROGRAMS.find((program) => program.slug === requestedProgramSlug) ??
      null
    : null;

  const matchedItem =
    !matchedProgram && requestedItemId
      ? GALLERY_ITEMS.find((item) => item.id === requestedItemId) ?? null
      : null;

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");

  // Ensure a valid deep-linked programme or item is never hidden by active filters or search
  useEffect(() => {
    if (matchedProgram || matchedItem) {
      setActiveCategory("All");
      setQuery("");
    }
  }, [matchedProgram, matchedItem]);

  // Only surface categories that contain verified programme photographs
  const populatedCategories = useMemo(
    () =>
      GALLERY_CATEGORY_TAXONOMY.filter((cat) =>
        ALL_PROGRAMS.some((program) => program.category === cat)
      ),
    []
  );

  const visiblePrograms = useMemo(() => {
    const q = query.trim().toLowerCase();

    return ALL_PROGRAMS.map((program) => {
      const matchesCategory =
        activeCategory === "All" || program.category === activeCategory;
      if (!matchesCategory) return null;

      if (!q) return program;

      const programMatches =
        program.title.toLowerCase().includes(q) ||
        program.category.toLowerCase().includes(q);

      if (programMatches) return program;

      const matchingItems = program.items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.caption.toLowerCase().includes(q)
      );

      if (matchingItems.length === 0) return null;
      return { ...program, items: matchingItems };
    }).filter((program): program is ResolvedGalleryProgram => Boolean(program));
  }, [activeCategory, query]);

  const handleReset = () => {
    setQuery("");
    setActiveCategory("All");
  };

  return (
    <>
      <div className="bg-white pt-10 sm:pt-12">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            {/* Interactive Category Filter Pills (Populated categories only) */}
            <div
              role="group"
              aria-label="Filter gallery by programme category"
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

            {/* Live Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search programmes or photographs..."
                aria-label="Search programmes or photographs"
                className="w-full rounded-full bg-[#f8fafc] border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-[#0f1729] placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              />
            </div>
          </div>
        </div>
      </div>

      {visiblePrograms.length > 0 ? (
        <GallerySection
          programs={visiblePrograms}
          activeProgramSlug={matchedProgram?.slug ?? null}
          initialItemId={matchedItem?.id ?? null}
        />
      ) : (
        <section className="bg-white py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center space-y-4">
              <p className="text-slate-500">
                No gallery programmes found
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

export function GalleryArchiveClient() {
  return (
    <Suspense fallback={<GallerySection programs={ALL_PROGRAMS} />}>
      <GalleryArchiveInner />
    </Suspense>
  );
}
