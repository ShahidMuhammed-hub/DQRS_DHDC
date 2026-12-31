"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES, SITE_INFO } from "@/data/dqrs";

const SLIDE_COUNT = HERO_SLIDES.length;
const AUTOPLAY_INTERVAL_MS = 3000;
const TRANSITION_DURATION_MS = 1200;

/**
 * Per-slide focal positions inspected against each 2:1 hero banner:
 * - inaugural-ceremony (1774x887): full-width 2:1 poster; keeps all three scholar portraits, headline, and date badge intact.
 * - grand-finale (1774x887): full-width 2:1 poster; preserves centered title, date, village frieze, and top-right handle.
 * - core-committee (2700x1350): centered vertical poster (x: 36.5%–63.3%, y: 8.1%–93.6%) flanked by decorative side wings;
 *   on mobile (<640px) the frame adapts to ~5:4 so the decorative wings trim cleanly while 100% of the poster artwork stays prominent.
 */
const HERO_SLIDE_FOCAL_POSITIONS: Record<string, string> = {
  "inaugural-ceremony": "50% 50%",
  "grand-finale": "50% 50%",
  "core-committee": "50% 50%",
};

const HERO_SLIDE_MOBILE_ASPECT_PADDING: Record<string, string> = {
  "inaugural-ceremony": "pt-[50%]",
  "grand-finale": "pt-[50%]",
  "core-committee": "pt-[78%]",
};

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const transitionCleanupRef = useRef<number | null>(null);

  // Respect prefers-reduced-motion media query without disabling autoplay or removing slides
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keep autoplay running continuously whenever the page is not hidden (safe across mobile WebViews)
  useEffect(() => {
    if (typeof document === "undefined") return;
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState !== "hidden");
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  const transitionTo = useCallback(
    (nextIndex: number, navDirection?: 1 | -1) => {
      if (nextIndex === current) return;

      const resolvedDirection: 1 | -1 =
        navDirection ?? (nextIndex > current ? 1 : -1);

      if (transitionCleanupRef.current !== null) {
        window.clearTimeout(transitionCleanupRef.current);
        transitionCleanupRef.current = null;
      }

      if (prefersReducedMotion) {
        setPrevious(null);
        setDirection(resolvedDirection);
        setCurrent(nextIndex);
        return;
      }

      setDirection(resolvedDirection);
      setPrevious(current);
      setCurrent(nextIndex);

      transitionCleanupRef.current = window.setTimeout(() => {
        setPrevious(null);
        transitionCleanupRef.current = null;
      }, TRANSITION_DURATION_MS);
    },
    [current, prefersReducedMotion]
  );

  // Cleanup any pending transition timer on unmount
  useEffect(() => {
    return () => {
      if (transitionCleanupRef.current !== null) {
        window.clearTimeout(transitionCleanupRef.current);
        transitionCleanupRef.current = null;
      }
    };
  }, []);

  const goPrev = useCallback(() => {
    transitionTo((current - 1 + SLIDE_COUNT) % SLIDE_COUNT, -1);
  }, [current, transitionTo]);

  const goNext = useCallback(() => {
    transitionTo((current + 1) % SLIDE_COUNT, 1);
  }, [current, transitionTo]);

  // Continuous non-overlapping 3000ms autoplay while page is visible (never paused by hover, focus, or touch)
  useEffect(() => {
    if (paused || !isPageVisible || SLIDE_COUNT < 2) return;

    const timer = window.setTimeout(() => {
      transitionTo((current + 1) % SLIDE_COUNT, 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [current, paused, isPageVisible, transitionTo]);

  const activeSlide = HERO_SLIDES[current];
  const mobileSpacerPadding =
    HERO_SLIDE_MOBILE_ASPECT_PADDING[activeSlide.id] ?? "pt-[50%]";

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured departmental banners"
      className="w-full overflow-x-clip bg-[#faf7f0] px-4 sm:px-5 lg:px-6 pt-3 sm:pt-4 pb-1 sm:pb-4"
    >
      {/* Scoped keyframes for subtle directional slide + gentle crossfade */}
      <style>{`
        @keyframes dqrs-hero-enter-next {
          0% {
            opacity: 0;
            transform: translate3d(2.5%, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes dqrs-hero-enter-prev {
          0% {
            opacity: 0;
            transform: translate3d(-2.5%, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>

      {/* Semantic H1 preserved for accessibility/SEO without overlaying visible HTML text on poster artwork */}
      <h1 className="sr-only">
        {SITE_INFO.fullName} ({SITE_INFO.shortName}) — {SITE_INFO.collegeName}
      </h1>

      {/* Responsive editorial hero frame: adapts cleanly to slide artwork composition on mobile (<640px) without decorative shadows/borders; exact native 2:1 capped at 720px on tablet/desktop */}
      <div className="group relative mx-auto w-full max-w-[1440px] sm:aspect-[2/1] sm:max-h-[720px] rounded-xl sm:rounded-2xl overflow-hidden sm:border sm:border-[#e5dfd2]/90 bg-[#faf7f0] sm:bg-[#0b1222] sm:shadow-[0_12px_36px_-22px_rgba(15,23,41,0.18)]">
        {/* In-flow aspect spacer guarantees non-zero height across mobile WebKit/Chromium and matches slide composition on mobile */}
        <div
          aria-hidden="true"
          className={`w-full ${mobileSpacerPadding} sm:pt-[50%] pointer-events-none transition-[padding-top] duration-500 ease-out`}
        />

        {HERO_SLIDES.map((s, idx) => {
          const isActive = idx === current;
          const isOutgoing = idx === previous && idx !== current;
          const shouldAnimateIn =
            isActive && previous !== null && !prefersReducedMotion;

          const objectPosition = HERO_SLIDE_FOCAL_POSITIONS[s.id] ?? "50% 50%";

          const layerClass = isActive
            ? "opacity-100 z-20"
            : isOutgoing
              ? "opacity-100 z-10 pointer-events-none"
              : "opacity-0 z-0 pointer-events-none";

          const enterAnimation = shouldAnimateIn
            ? `${direction === 1 ? "dqrs-hero-enter-next" : "dqrs-hero-enter-prev"} ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`
            : "none";

          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${SLIDE_COUNT}: ${s.title}`}
              aria-hidden={!isActive}
              style={{ animation: enterAnimation }}
              className={`absolute inset-0 w-full h-full overflow-hidden will-change-[opacity,transform] ${layerClass}`}
            >
              <img
                src={s.image}
                alt={s.imageAlt}
                width={1774}
                height={887}
                loading="eager"
                decoding="async"
                style={{ objectPosition }}
                className="block w-full h-full object-cover select-none"
              />
            </div>
          );
        })}

        {/* Tablet & Desktop overlaid navigation arrows (44x44px hit area, always visible on touch/tablet, restrained hover-reveal on pointer desktop) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:inline-flex absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full transition-opacity opacity-90 [@media(hover:hover)]:lg:opacity-0 [@media(hover:hover)]:lg:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <span className="w-10 h-10 rounded-full bg-[#0f1729]/60 hover:bg-[#0f1729]/85 text-white backdrop-blur-sm border border-white/25 shadow-md inline-flex items-center justify-center transition-colors">
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:inline-flex absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full transition-opacity opacity-90 [@media(hover:hover)]:lg:opacity-0 [@media(hover:hover)]:lg:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <span className="w-10 h-10 rounded-full bg-[#0f1729]/60 hover:bg-[#0f1729]/85 text-white backdrop-blur-sm border border-white/25 shadow-md inline-flex items-center justify-center transition-colors">
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </span>
        </button>

        {/* Tablet & Desktop centered bottom indicators + pause/play (sleek visual pill with 44px-tall accessible hit targets) */}
        <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-30 items-center gap-1 rounded-full bg-[#0f1729]/65 backdrop-blur-md border border-white/20 px-2.5 h-8 shadow-md">
          <div
            className="flex items-center"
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
                onClick={() => transitionTo(idx)}
                className="h-11 min-w-[32px] px-1.5 -my-1.5 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ease-out ${
                    idx === current
                      ? "w-6 bg-[#e7b008]"
                      : "w-2 bg-white/60 hover:bg-white/90"
                  }`}
                />
              </button>
            ))}
          </div>

          <span aria-hidden="true" className="h-3 w-px bg-white/25 mx-0.5" />

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="w-11 h-11 -my-1.5 -mr-2 rounded-full text-white/90 hover:text-[#f59e0b] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle, integrated mobile control strip (<640px): 44px accessible touch targets with restrained visual footprint */}
      <div className="sm:hidden mx-auto w-full max-w-[1440px] mt-0.5 flex items-center justify-center">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="w-11 h-11 rounded-full text-[#0f1729]/70 active:bg-[#0f1729]/5 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <div
          className="flex items-center"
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
              onClick={() => transitionTo(idx)}
              className="h-11 min-w-[32px] px-1 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <span
                className={`block h-[5px] rounded-full transition-all duration-500 ease-out ${
                  idx === current
                    ? "w-5 bg-[#0f1729]"
                    : "w-[5px] bg-[#0f1729]/30"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="w-11 h-11 rounded-full text-[#0f1729]/70 active:bg-[#0f1729]/5 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <span
          aria-hidden="true"
          className="h-3 w-px bg-[#0f1729]/15 mx-0.5 shrink-0"
        />

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="w-11 h-11 rounded-full text-[#0f1729]/45 active:bg-[#0f1729]/5 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          {paused ? (
            <Play className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Pause className="w-3 h-3" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
