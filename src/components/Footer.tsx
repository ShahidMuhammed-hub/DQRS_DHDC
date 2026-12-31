import Link from "next/link";
import { Mail, MapPin, Instagram, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/dqrs";

export function Footer() {
  return (
    <footer className="bg-[#030712] text-[#d1d5db] border-t border-slate-800/80">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {/* Column 1: Brand & Institutional Identity */}
          <div className="space-y-3">
            <Link
              href="/"
              aria-label="DQRS Homepage"
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded-xl"
            >
              <img
                src={SITE_INFO.emblem}
                alt="DQRS Emblem"
                width={552}
                height={1475}
                className="h-9 sm:h-10 w-auto object-contain shrink-0"
              />
              <span className="min-w-0 flex flex-col">
                <span className="font-display text-base font-extrabold tracking-tight text-white leading-none">
                  {SITE_INFO.shortName}
                </span>
                <span className="text-xs font-medium text-slate-300 leading-snug mt-0.5">
                  {SITE_INFO.fullName}
                </span>
              </span>
            </Link>
            <p className="hidden sm:block text-sm leading-relaxed text-slate-400">
              {SITE_INFO.fullName} at {SITE_INFO.collegeName}, affiliated with{" "}
              {SITE_INFO.universityAffiliation}.
            </p>
            <div className="space-y-1.5 text-xs sm:text-sm">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 py-1 sm:py-0 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin
                  className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{SITE_INFO.locationShort}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2 py-1 sm:py-0 text-slate-300 hover:text-white transition-colors"
              >
                <Mail
                  className="w-4 h-4 text-[#f59e0b] shrink-0"
                  aria-hidden="true"
                />
                <span className="break-all">{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Columns 2 & 3: Compact 2-column nav grid on mobile, individual columns on md+/desktop */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: Explore */}
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold text-white mb-2.5 sm:mb-3">
                Explore
              </h2>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    About DQRS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#academics"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Academic Disciplines
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#research"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Research &amp; Contributions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Department */}
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold text-white mb-2.5 sm:mb-3">
                Department
              </h2>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/events#initiatives"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Departmental Initiatives
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leaders"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Core Committee ({SITE_INFO.academicYear})
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    News &amp; Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="inline-block py-1 sm:py-0 hover:text-[#f59e0b] transition-colors"
                  >
                    Life at DQRS Gallery
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Stay Connected Card (Compact institutional pattern) */}
          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-white mb-2.5 sm:mb-3">
              Stay Connected
            </h2>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3">
              <p className="hidden sm:block text-sm text-slate-300 leading-snug">
                Follow departmental announcements, conferences, and academic
                updates from DQRS.
              </p>
              <div className="flex flex-col sm:flex-col gap-2">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#f59e0b] hover:bg-[#e7b008] text-[#111827] font-bold text-sm px-4 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Email Department</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-4 py-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#f59e0b]" aria-hidden="true" />
                  <span>{SITE_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2.5 text-xs text-slate-400 text-center sm:text-left">
          <p>
            © 2026 {SITE_INFO.fullName} ({SITE_INFO.shortName}). All rights
            reserved.
          </p>
          <p>
            {SITE_INFO.collegeName} · {SITE_INFO.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
