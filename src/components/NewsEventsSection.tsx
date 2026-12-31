"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FEATURED_EVENTS, PROGRAMME_SPOTLIGHTS } from "@/data/dqrs";

const EVENT_COUNT = FEATURED_EVENTS.length;
const AUTOPLAY_INTERVAL_MS = 3500;
const TRANSITION_DURATION_MS = 1000;

/**
 * Per-asset focal positioning verified against each source image in a 3:4 portrait frame:
 * - Portrait posters (0.76 aspect ratio) sit centered with full poster text and logos intact.
 * - Landscape photograph (1399x1124) focuses slightly right of centre (54%) to centre
 *   both the speaking elder scholar and the bottom institutional crest strip cleanly.
 */
const FEATURED_EVENT_FOCAL_POSITIONS: Record<string, string> = {
  "international-symposium": "50% 50%",
  "rihlatul-qari": "50% 50%",
  "inaugural-ceremony": "54% 25%",
};

export function NewsEventsSection() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const transitionCleanupRef = useRef<number | null>(null);

  // Sync prefers-reduced-motion media query
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const transitionTo = useCallback(
    (nextIndex: number, navDirection?: 1 | -1) => {
      if (nextIndex === index) return;

      const resolvedDirection: 1 | -1 =
        navDirection ?? (nextIndex > index ? 1 : -1);

      if (transitionCleanupRef.current !== null) {
        window.clearTimeout(transitionCleanupRef.current);
        transitionCleanupRef.current = null;
      }

      if (prefersReducedMotion) {
        setPrevious(null);
        setDirection(resolvedDirection);
        setIndex(nextIndex);
        return;
      }

      setDirection(resolvedDirection);
      setPrevious(index);
      setIndex(nextIndex);

      transitionCleanupRef.current = window.setTimeout(() => {
        setPrevious(null);
        transitionCleanupRef.current = null;
      }, TRANSITION_DURATION_MS);
    },
    [index, prefersReducedMotion]
  );

  // Cleanup any pending transition timer on unmount
  useEffect(() => {
    return () => {
      if (transitionCleanupRef.current !== null) {
        window.clearTimeout(transitionCleanupRef.current);
      }
    };
  }, []);

  const handlePrev = useCallback(() => {
    transitionTo((index - 1 + EVENT_COUNT) % EVENT_COUNT, -1);
  }, [index, transitionTo]);

  const handleNext = useCallback(() => {
    transitionTo((index + 1) % EVENT_COUNT, 1);
  }, [index, transitionTo]);

  // Single non-overlapping 3500ms autoplay timer; resets on manual navigation and pauses on hover/keyboard focus
  useEffect(() => {
    if (isHovered || isKeyboardFocused) return;

    const timer = window.setTimeout(() => {
      transitionTo((index + 1) % EVENT_COUNT, 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [index, isHovered, isKeyboardFocused, transitionTo]);

  return (
    <section
      id="events"
      className="bg-[#f8fafc] py-12 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      {/* Scoped keyframes for synchronized 1000ms horizontal slide + gentle crossfade */}
      <style>{`
        @keyframes dqrs-event-media-in-next {
          0% {
            opacity: 0;
            transform: translate3d(5%, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes dqrs-event-media-in-prev {
          0% {
            opacity: 0;
            transform: translate3d(-5%, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes dqrs-event-copy-in-next {
          0% {
            opacity: 0;
            transform: translate3d(18px, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes dqrs-event-copy-in-prev {
          0% {
            opacity: 0;
            transform: translate3d(-18px, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes dqrs-event-copy-out-next {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
          100% {
            opacity: 0;
            transform: translate3d(-14px, 0, 0);
          }
        }
        @keyframes dqrs-event-copy-out-prev {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
          100% {
            opacity: 0;
            transform: translate3d(14px, 0, 0);
          }
        }
      `}</style>

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-7 border-b border-slate-200/90">
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span
                aria-hidden="true"
                className="h-px w-5 sm:w-6 bg-[#e7b008] shrink-0"
              />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">
                STAY UPDATED
              </span>
            </div>
            <h2 className="font-display text-[1.65rem] sm:text-4xl font-bold tracking-[-0.025em] text-[#0f1729] leading-tight">
              News &amp; Events
            </h2>
          </div>

          <Link
            href="/events"
            className="group inline-flex items-center gap-2 self-start sm:self-auto py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-semibold text-[#0f1729] hover:text-[#b45309] underline underline-offset-4 decoration-slate-300 hover:decoration-[#e7b008] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1729] rounded"
          >
            <span>View Full Archive</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Desktop 8/4 Editorial Split: Portrait-First Featured Event Showcase + Balanced Spotlights */}
        <div className="pt-7 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left 8 cols: Portrait-First Featured Event Carousel */}
          <article
            aria-roledescription="carousel"
            aria-label="Featured departmental events"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={(e) => {
              if (
                e.target instanceof HTMLElement &&
                e.target.matches(":focus-visible")
              ) {
                setIsKeyboardFocused(true);
              }
            }}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsKeyboardFocused(false);
              }
            }}
            className="lg:col-span-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-start">
              {/* Prominent 3:4 Portrait Media Frame (consistent with Events archive) */}
              <div className="md:col-span-7">
                <div className="relative aspect-[3/4] w-full max-w-[340px] sm:max-w-[420px] md:max-w-none mx-auto rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-[0_14px_38px_-18px_rgba(15,23,41,0.18)]">
                  {FEATURED_EVENTS.map((ev, i) => {
                    const isActive = i === index;
                    const isOutgoing = i === previous && i !== index;
                    const shouldAnimateIn =
                      isActive && previous !== null && !prefersReducedMotion;

                    const objectPosition =
                      FEATURED_EVENT_FOCAL_POSITIONS[ev.id] ??
                      (ev.isPoster ? "50% 50%" : "50% 25%");

                    const layerClass = isActive
                      ? "opacity-100 z-20"
                      : isOutgoing
                        ? "opacity-100 z-10 pointer-events-none"
                        : "opacity-0 z-0 pointer-events-none";

                    const mediaAnimation = shouldAnimateIn
                      ? `${direction === 1 ? "dqrs-event-media-in-next" : "dqrs-event-media-in-prev"} ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`
                      : "none";

                    return (
                      <img
                        key={ev.id}
                        src={ev.image}
                        alt={ev.alt}
                        aria-hidden={!isActive}
                        loading="eager"
                        decoding="async"
                        style={{
                          objectPosition,
                          animation: mediaAnimation,
                        }}
                        className={`absolute inset-0 block w-full h-full object-cover select-none will-change-[opacity,transform] ${layerClass}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Synchronized Editorial Event Metadata, Copy & Slideshow Controls */}
              <div className="md:col-span-5 flex flex-col justify-between gap-5 sm:gap-6 md:pt-1">
                <div className="relative grid overflow-hidden">
                  {FEATURED_EVENTS.map((ev, i) => {
                    const isActive = i === index;
                    const isOutgoing = i === previous && i !== index;
                    const shouldAnimateIn =
                      isActive && previous !== null && !prefersReducedMotion;
                    const shouldAnimateOut =
                      isOutgoing && !prefersReducedMotion;

                    const copyAnimation = shouldAnimateIn
                      ? `${direction === 1 ? "dqrs-event-copy-in-next" : "dqrs-event-copy-in-prev"} ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`
                      : shouldAnimateOut
                        ? `${direction === 1 ? "dqrs-event-copy-out-next" : "dqrs-event-copy-out-prev"} ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`
                        : "none";

                    const copyLayerClass = isActive
                      ? "opacity-100 z-20"
                      : isOutgoing
                        ? "opacity-0 z-10 pointer-events-none"
                        : "opacity-0 z-0 pointer-events-none";

                    return (
                      <div
                        key={ev.id}
                        aria-hidden={!isActive}
                        style={{ animation: copyAnimation }}
                        className={`col-start-1 row-start-1 space-y-3 sm:space-y-4 will-change-[opacity,transform] ${copyLayerClass}`}
                      >
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                          <span className="text-[#b45309]">{ev.label}</span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <Calendar
                              className="w-3.5 h-3.5 text-[#b45309]"
                              aria-hidden="true"
                            />
                            {ev.dateNote}
                          </span>
                        </div>

                        <h3 className="font-display text-[1.35rem] sm:text-[26px] font-bold tracking-[-0.02em] text-[#0f1729] leading-snug">
                          {ev.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                          <span className="sm:hidden">
                            {ev.mobileDescription ?? ev.description}
                          </span>
                          <span className="hidden sm:inline">
                            {ev.description}
                          </span>
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination Dots, Counter & Prev/Next Controls (44px touch areas on mobile/tablet) */}
                <div className="pt-4 sm:pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div
                      className="flex items-center -ml-2 lg:-ml-1.5"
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
                          onClick={() => transitionTo(i)}
                          className="h-11 min-w-[34px] px-2 -my-3 lg:h-8 lg:min-w-[26px] lg:px-1.5 lg:-my-2 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all ${
                              i === index
                                ? "w-6 bg-[#0f1729]"
                                : "w-2 bg-slate-300 hover:bg-slate-400"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {index + 1} / {EVENT_COUNT}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 lg:gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous featured event"
                      className="w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-white border border-slate-300 hover:border-[#0f1729] text-[#0f1729] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next featured event"
                      className="w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-white border border-slate-300 hover:border-[#0f1729] text-[#0f1729] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Right 4 cols: Balanced Programme Spotlights (3-col on tablet, vertical rail on desktop) */}
          <aside className="lg:col-span-4 lg:border-l lg:border-slate-200/90 lg:pl-8 xl:pl-10 space-y-4 sm:space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
              Programme Spotlights
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-0 lg:divide-y lg:divide-slate-200/80">
              {PROGRAMME_SPOTLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="pt-3.5 sm:pt-4 border-t border-slate-200/80 first:pt-0 first:border-t-0 md:pt-0 md:border-t-0 lg:py-4 lg:first:pt-0 lg:last:pb-0"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
                    {item.kicker}
                  </span>
                  <h4 className="font-display text-base font-semibold text-[#0f1729] mt-0.5 sm:mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 sm:pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/events"
                className="group inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729] hover:text-[#b45309] transition-colors"
              >
                <span>View Events Archive</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/events#initiatives"
                className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs font-medium text-slate-500 hover:text-[#0f1729] transition-colors"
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
