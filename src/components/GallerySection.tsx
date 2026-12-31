"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_ITEMS,
  GALLERY_PROGRAMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/dqrs";

export interface ResolvedGalleryProgram {
  slug: string;
  title: string;
  category: GalleryCategory;
  items: GalleryItem[];
}

interface GallerySectionProps {
  programs?: ResolvedGalleryProgram[];
  items?: GalleryItem[];
  activeProgramSlug?: string | null;
  initialItemId?: string | null;
}

function getDefaultPrograms(items: GalleryItem[]): ResolvedGalleryProgram[] {
  const itemsById = new Map(items.map((item) => [item.id, item]));
  return GALLERY_PROGRAMS.map((program) => ({
    slug: program.slug,
    title: program.title,
    category: program.category,
    items: program.itemIds
      .map((id) => itemsById.get(id))
      .filter((item): item is GalleryItem => Boolean(item)),
  })).filter((program) => program.items.length > 0);
}

function getAspectClass(item: GalleryItem, isWideHero = false): string {
  if (isWideHero) {
    return "aspect-[16/9] lg:aspect-[2/1]";
  }
  switch (item.aspectRatio) {
    case "16/9":
      return "aspect-[16/9]";
    case "4/3":
      return "aspect-[4/3]";
    case "4/5":
      return "aspect-[4/5]";
    case "3/4":
      return "aspect-[3/4]";
    default:
      return item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";
  }
}

export function GallerySection({
  programs,
  items = GALLERY_ITEMS,
  activeProgramSlug = null,
  initialItemId = null,
}: GallerySectionProps) {
  const resolvedPrograms = useMemo(
    () => programs ?? getDefaultPrograms(items),
    [programs, items]
  );

  // Flattened visible photo list for seamless prev/next lightbox navigation
  const allVisibleItems = useMemo(
    () => resolvedPrograms.flatMap((program) => program.items),
    [resolvedPrograms]
  );

  const itemIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allVisibleItems.forEach((item, index) => {
      map.set(item.id, index);
    });
    return map;
  }, [allVisibleItems]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [highlightedProgramSlug, setHighlightedProgramSlug] = useState<
    string | null
  >(null);
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(
    null
  );

  const handledProgramSlugRef = useRef<string | null>(null);
  const handledItemIdRef = useRef<string | null>(null);
  const programSectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const photoButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastOpenedIdRef = useRef<string | null>(null);

  // Programme deep-link (?program=<slug>): scroll to programme section without auto-opening lightbox
  useEffect(() => {
    if (!activeProgramSlug) {
      handledProgramSlugRef.current = null;
      return;
    }
    if (handledProgramSlugRef.current === activeProgramSlug) return;

    const targetProgram = resolvedPrograms.find(
      (program) => program.slug === activeProgramSlug
    );
    if (!targetProgram) return;

    handledProgramSlugRef.current = activeProgramSlug;
    setHighlightedProgramSlug(activeProgramSlug);

    const sectionEl = programSectionRefs.current[activeProgramSlug];
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeProgramSlug, resolvedPrograms]);

  // Backward-compatible item deep-link (?item=<id>) when ?program= is not provided
  useEffect(() => {
    if (activeProgramSlug || !initialItemId) {
      handledItemIdRef.current = null;
      return;
    }
    if (handledItemIdRef.current === initialItemId) return;

    const matchIndex = itemIndexMap.get(initialItemId);
    if (matchIndex === undefined) return;

    handledItemIdRef.current = initialItemId;
    setHighlightedItemId(initialItemId);
    lastOpenedIdRef.current = initialItemId;

    const targetButton = photoButtonRefs.current[initialItemId];
    if (targetButton) {
      targetButton.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    setActiveIndex(matchIndex);
  }, [activeProgramSlug, initialItemId, itemIndexMap]);

  // Keep activeIndex valid if filters change
  useEffect(() => {
    if (activeIndex !== null && activeIndex >= allVisibleItems.length) {
      setActiveIndex(null);
    }
  }, [activeIndex, allVisibleItems.length]);

  // Keyboard & scroll-lock handling for Lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft" && allVisibleItems.length > 1) {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + allVisibleItems.length) % allVisibleItems.length
        );
      }
      if (e.key === "ArrowRight" && allVisibleItems.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % allVisibleItems.length
        );
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, allVisibleItems.length]);

  const handleOpenLightbox = (itemId: string, index: number) => {
    lastOpenedIdRef.current = itemId;
    setActiveIndex(index);
  };

  const handleCloseLightbox = () => {
    setActiveIndex(null);
    if (lastOpenedIdRef.current) {
      const btn = photoButtonRefs.current[lastOpenedIdRef.current];
      window.setTimeout(() => btn?.focus(), 0);
    }
  };

  const activeItem =
    activeIndex !== null ? allVisibleItems[activeIndex] ?? null : null;

  return (
    <div id="gallery" className="bg-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="divide-y divide-slate-200/80">
          {resolvedPrograms.map((program) => {
            const isHighlightedProgram =
              highlightedProgramSlug === program.slug;
            const isSinglePhoto = program.items.length === 1;

            return (
              <section
                key={program.slug}
                id={`program-${program.slug}`}
                ref={(el) => {
                  programSectionRefs.current[program.slug] = el;
                }}
                aria-labelledby={`program-heading-${program.slug}`}
                className="scroll-mt-28 py-12 sm:py-16 first:pt-2 last:pb-4"
              >
                {/* Programme Section Heading */}
                <div
                  className={`mb-7 sm:mb-9 transition-colors ${
                    isHighlightedProgram
                      ? "pl-4 border-l-2 border-[#e7b008]"
                      : ""
                  }`}
                >
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">
                    {program.category}
                  </p>
                  <h2
                    id={`program-heading-${program.slug}`}
                    className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold tracking-tight text-[#0f1729] mt-1.5"
                  >
                    {program.title}
                  </h2>
                </div>

                {/* Editorial Photograph Layout */}
                {isSinglePhoto ? (
                  (() => {
                    const item = program.items[0];
                    const globalIndex = itemIndexMap.get(item.id) ?? 0;
                    const isWideFeature = item.aspectRatio === "16/9";
                    const isPortrait = item.orientation === "portrait";
                    const isHighlightedItem = highlightedItemId === item.id;

                    if (isWideFeature) {
                      return (
                        <figure className="w-full">
                          <button
                            id={`gallery-item-${item.id}`}
                            ref={(el) => {
                              photoButtonRefs.current[item.id] = el;
                            }}
                            type="button"
                            onClick={() =>
                              handleOpenLightbox(item.id, globalIndex)
                            }
                            aria-label={`Open ${item.title} photograph in lightbox`}
                            className={`group relative block w-full ${getAspectClass(
                              item,
                              true
                            )} rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-md transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] focus-visible:ring-offset-2 ${
                              isHighlightedItem
                                ? "ring-2 ring-[#e7b008] ring-offset-4"
                                : ""
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.alt}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0f1729]/75 backdrop-blur-sm text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <Expand className="w-4 h-4" />
                            </span>
                          </button>
                          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            {item.caption && (
                              <figcaption className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                                {item.caption}
                              </figcaption>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenLightbox(item.id, globalIndex)
                              }
                              className="inline-flex items-center gap-2 self-start sm:self-auto text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729] hover:text-[#b45309] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] rounded"
                            >
                              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>View Photograph</span>
                            </button>
                          </div>
                        </figure>
                      );
                    }

                    return (
                      <figure className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-end">
                        <div
                          className={
                            isPortrait
                              ? "md:col-span-7 lg:col-span-6"
                              : "md:col-span-8 lg:col-span-8"
                          }
                        >
                          <button
                            id={`gallery-item-${item.id}`}
                            ref={(el) => {
                              photoButtonRefs.current[item.id] = el;
                            }}
                            type="button"
                            onClick={() =>
                              handleOpenLightbox(item.id, globalIndex)
                            }
                            aria-label={`Open ${item.title} photograph in lightbox`}
                            className={`group relative block w-full ${getAspectClass(
                              item
                            )} rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-md transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] focus-visible:ring-offset-2 ${
                              isHighlightedItem
                                ? "ring-2 ring-[#e7b008] ring-offset-4"
                                : ""
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.alt}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0f1729]/75 backdrop-blur-sm text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <Expand className="w-4 h-4" />
                            </span>
                          </button>
                        </div>

                        <div
                          className={
                            isPortrait
                              ? "md:col-span-5 lg:col-span-6 pb-1"
                              : "md:col-span-4 lg:col-span-4 pb-1"
                          }
                        >
                          <div className="max-w-md border-t border-slate-200/80 pt-4 sm:pt-5 space-y-4">
                            {item.caption && (
                              <figcaption className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                {item.caption}
                              </figcaption>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenLightbox(item.id, globalIndex)
                              }
                              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729] hover:text-[#b45309] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] rounded"
                            >
                              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>View Photograph</span>
                            </button>
                          </div>
                        </div>
                      </figure>
                    );
                  })()
                ) : (
                  /* Multi-photograph programme: balanced 2-column editorial grid (optional full-width lead for 3+ with landscape hero) */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {program.items.map((item, idx) => {
                      const globalIndex = itemIndexMap.get(item.id) ?? 0;
                      const isFeaturedLead =
                        program.items.length >= 3 &&
                        idx === 0 &&
                        item.orientation === "landscape";
                      const aspectClass = isFeaturedLead
                        ? "aspect-[16/9]"
                        : getAspectClass(item);
                      const isHighlightedItem = highlightedItemId === item.id;

                      return (
                        <figure
                          key={item.id}
                          className={isFeaturedLead ? "md:col-span-2" : ""}
                        >
                          <button
                            id={`gallery-item-${item.id}`}
                            ref={(el) => {
                              photoButtonRefs.current[item.id] = el;
                            }}
                            type="button"
                            onClick={() =>
                              handleOpenLightbox(item.id, globalIndex)
                            }
                            aria-label={`Open ${item.title} photograph in lightbox`}
                            className={`group relative block w-full ${aspectClass} rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-md transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] focus-visible:ring-offset-2 ${
                              isHighlightedItem
                                ? "ring-2 ring-[#e7b008] ring-offset-4"
                                : ""
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.alt}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0f1729]/75 backdrop-blur-sm text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <Expand className="w-4 h-4" />
                            </span>
                          </button>
                          {item.caption && (
                            <figcaption className="mt-3 text-sm text-slate-600 leading-relaxed max-w-2xl">
                              {item.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Existing Accessible Lightbox Modal (z-[100]) */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activeItem.title}`}
          className="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseLightbox();
          }}
        >
          <div className="max-w-site mx-auto w-full flex items-center justify-between text-white">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              {activeIndex + 1} / {allVisibleItems.length} ·{" "}
              {activeItem.category}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleCloseLightbox}
              aria-label="Close image viewer"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {allVisibleItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + allVisibleItems.length) %
                      allVisibleItems.length
                  )
                }
                aria-label="Previous gallery image"
                className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
            )}

            <img
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[70vh] max-w-[85vw] object-contain rounded-xl shadow-2xl"
            />

            {allVisibleItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % allVisibleItems.length)
                }
                aria-label="Next gallery image"
                className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="max-w-2xl mx-auto text-center space-y-1">
            <h3 className="font-display text-lg font-bold text-white">
              {activeItem.title}
            </h3>
            <p className="text-sm text-slate-300">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
