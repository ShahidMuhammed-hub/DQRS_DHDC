"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  title: string;
}

interface ImageLightboxProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (hasMultiple && event.key === "ArrowLeft") {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
        return;
      }

      if (hasMultiple && event.key === "ArrowRight") {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  const handlePrev = () =>
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () =>
    onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] bg-[#030712]/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 lg:p-8"
    >
      {/* Top Bar: Counter + Close */}
      <div
        className="max-w-site mx-auto w-full flex items-center justify-between gap-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 tabular-nums">
          {activeIndex + 1} / {items.length}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Center Stage: Full Uncropped Image + Prev/Next */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center my-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous event image"
            className="absolute left-0 sm:left-2 lg:left-4 z-10 w-11 h-11 rounded-full bg-[#0f1729]/75 hover:bg-[#0f1729] text-white border border-white/20 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[74vh] sm:max-h-[78vh] max-w-[calc(100vw-6.5rem)] sm:max-w-[82vw] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next event image"
            className="absolute right-0 sm:right-2 lg:right-4 z-10 w-11 h-11 rounded-full bg-[#0f1729]/75 hover:bg-[#0f1729] text-white border border-white/20 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Title Only */}
      <div className="max-w-3xl mx-auto w-full text-center px-2">
        <h2
          id="event-lightbox-title"
          className="font-display text-base sm:text-lg font-semibold tracking-[-0.01em] text-white leading-snug"
        >
          {current.title}
        </h2>
      </div>
    </div>
  );
}
