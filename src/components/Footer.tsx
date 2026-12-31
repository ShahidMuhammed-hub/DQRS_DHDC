import Link from "next/link";
import { Mail, MapPin, Instagram, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/dqrs";

export function Footer() {
  return (
    <footer className="bg-[#030712] text-[#d1d5db] border-t border-slate-800/80">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand & Institutional Identity */}
          <div className="space-y-5">
            <Link
              href="/"
              aria-label="DQRS Homepage"
              className="inline-flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded-xl"
            >
              <span className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/images/branding/dqrs-emblem.png"
                  alt="DQRS Emblem"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="min-w-0 flex flex-col">
                <span className="font-display text-lg font-extrabold tracking-tight text-white leading-none">
                  {SITE_INFO.shortName}
                </span>
                <span className="text-xs font-medium text-slate-300 leading-snug mt-1">
                  {SITE_INFO.fullName}
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {SITE_INFO.fullName} at {SITE_INFO.collegeName}, affiliated with{" "}
              {SITE_INFO.universityAffiliation}.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin
                  className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{SITE_INFO.locationShort}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail
                  className="w-4 h-4 text-[#f59e0b] shrink-0"
                  aria-hidden="true"
                />
                <span className="break-all">{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h2 className="font-display text-lg font-bold text-white mb-5">
              Explore
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-[#f59e0b] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#f59e0b] transition-colors">
                  About DQRS
                </Link>
              </li>
              <li>
                <Link
                  href="/#academics"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Academic Disciplines
                </Link>
              </li>
              <li>
                <Link
                  href="/#research"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Research &amp; Contributions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Department */}
          <div>
            <h2 className="font-display text-lg font-bold text-white mb-5">
              Department
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/#programmes"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Departmental Initiatives
                </Link>
              </li>
              <li>
                <Link
                  href="/#achievements"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Academic Achievements
                </Link>
              </li>
              <li>
                <Link
                  href="/leaders"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Core Committee ({SITE_INFO.academicYear})
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#f59e0b] transition-colors"
                >
                  Life at DQRS Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Connected Card (ASAS Column 4 pattern) */}
          <div>
            <h2 className="font-display text-lg font-bold text-white mb-5">
              Stay Connected
            </h2>
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                Follow departmental announcements, conferences, and academic
                updates from DQRS.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f59e0b] hover:bg-[#e7b008] text-[#111827] font-bold text-sm px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Email Department</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-4 py-2.5 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#f59e0b]" aria-hidden="true" />
                  <span>{SITE_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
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
