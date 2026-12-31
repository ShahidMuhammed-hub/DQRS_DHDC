"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Menu, X, ArrowUpRight, Instagram } from "lucide-react";
import { MOBILE_NAV_LINKS, NAV_LINKS, SITE_INFO } from "@/data/dqrs";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* ASAS Reference: 36px Utility Strip that collapses cleanly on scroll */}
      <div
        className={`hidden md:block bg-[#0f172a] text-white transition-all duration-300 overflow-hidden ${
          scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        }`}
      >
        <div className="max-w-site mx-auto h-9 px-5 lg:px-8 flex items-center justify-between gap-4 text-xs font-medium tracking-wide">
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#f59e0b] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#f59e0b] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#f59e0b] transition-colors whitespace-nowrap truncate"
            >
              <MapPin className="w-3.5 h-3.5 text-[#f59e0b] shrink-0" aria-hidden="true" />
              <span className="truncate">DHDC, {SITE_INFO.locationShort}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-[11px] uppercase tracking-[0.14em] text-slate-400">
              {SITE_INFO.tagline}
            </span>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow DQRS on Instagram"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#f59e0b] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Frosted-Glass Sticky Header: 64px on mobile, 80px on tablet, 96px (h-24) on desktop */}
      <header className="sticky top-0 z-50 h-16 sm:h-20 lg:h-24 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-shadow">
        <div className="max-w-site mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
          <Link
            href="/"
            aria-label="DQRS Home — Department of Qur’an and Related Sciences"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial lg:shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded-md"
          >
            <img
              src={SITE_INFO.emblem}
              alt="DQRS Emblem"
              width={552}
              height={1475}
              className="h-9 sm:h-11 lg:h-12 w-auto object-contain shrink-0"
            />
            <span className="min-w-0 flex flex-col">
              <span className="font-display text-base sm:text-xl font-extrabold tracking-tight text-[#0f1729] leading-none">
                {SITE_INFO.shortName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.01em] text-slate-600 leading-[1.2] mt-0.5 break-words sm:whitespace-nowrap">
                {SITE_INFO.fullName}
              </span>
            </span>
          </Link>

          {/* COR-03: Desktop Navigation active from 1024px (lg:flex) with 7 concise links matching ASAS */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center shrink-0"
          >
            {NAV_LINKS.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.startsWith("/#") && pathname === item.href;
              return (
                <div key={item.label} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2 xl:mx-3 text-slate-300 select-none text-xs"
                    >
                      |
                    </span>
                  )}
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-0.5 text-[13px] xl:text-sm font-bold uppercase tracking-[0.03em] whitespace-nowrap transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded ${
                      isActive
                        ? "text-[#b45309]"
                        : "text-[#0f1729]/80 hover:text-[#0f1729]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.externalArrow && (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#e7b008]" aria-hidden="true" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mobile / Tablet Menu Toggle (< 1024px) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0f1729] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer (< 1024px) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          id="mobile-navigation-drawer"
        >
          <div
            className="fixed inset-0 bg-[#030712]/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-[min(86vw,320px)] sm:w-[340px] max-w-full bg-white shadow-2xl flex flex-col">
            <div className="min-h-[64px] sm:h-20 px-4 sm:px-5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2.5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 min-w-0 flex-1 py-1"
              >
                <img
                  src={SITE_INFO.emblem}
                  alt="DQRS Emblem"
                  width={552}
                  height={1475}
                  className="h-9 w-auto object-contain shrink-0"
                />
                <span className="min-w-0 flex flex-col">
                  <span className="font-display text-base font-extrabold tracking-tight text-[#0f1729] leading-none">
                    {SITE_INFO.shortName}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 leading-[1.2] mt-0.5 break-words">
                    {SITE_INFO.fullName}
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#0f1729] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile Menu Links"
              className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 flex flex-col gap-1.5"
            >
              {MOBILE_NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") && pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${
                      isActive
                        ? "bg-amber-50 text-[#b45309]"
                        : "text-[#0f1729] hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.externalArrow && (
                      <ArrowUpRight className="w-4 h-4 text-[#e7b008] shrink-0" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="px-4 sm:px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] border-t border-slate-200 bg-slate-50 space-y-1 text-xs">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="min-h-[44px] px-2 -mx-2 py-2.5 rounded-lg flex items-center gap-2.5 text-[#0f1729] font-medium hover:text-[#b45309] hover:bg-slate-100/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              >
                <Mail className="w-4 h-4 text-[#f59e0b] shrink-0" aria-hidden="true" />
                <span className="truncate">{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-2 -mx-2 py-2.5 rounded-lg flex items-center gap-2.5 text-[#0f1729] font-medium hover:text-[#b45309] hover:bg-slate-100/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
              >
                <Instagram className="w-4 h-4 text-[#f59e0b] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
