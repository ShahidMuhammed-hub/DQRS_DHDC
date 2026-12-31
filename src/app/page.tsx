import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_STATS,
  DEPARTMENTAL_INITIATIVES,
  FEATURED_RESEARCH,
  SITE_INFO,
  VISION_MISSION,
} from "@/data/dqrs";
import { HeroCarousel } from "@/components/HeroCarousel";
import { LeadershipSection } from "@/components/LeadershipSection";
import { NewsEventsSection } from "@/components/NewsEventsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const scholarlyHeritage = FEATURED_RESEARCH.find(
    (item) => item.eyebrow === "SCHOLARLY HERITAGE"
  );

  return (
    <>
      {/* 1. Hero Banner & Carousel */}
      <HeroCarousel />

      {/* 2. Department Introduction (Left Editorial Copy / Right Framed Emblem) */}
      <section
        id="about"
        className="bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* LEFT COLUMN — Minimal Editorial Copy */}
            <div className="lg:col-span-7 space-y-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#e7b008] shrink-0"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {SITE_INFO.collegeName}
                </span>
              </div>

              <h2 className="font-display text-[2.15rem] sm:text-5xl lg:text-[52px] xl:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0f1729]">
                Department of{" "}
                <span className="gold-text-gradient">
                  Qur’an and Related Sciences
                </span>
              </h2>

              <p className="max-w-[48ch] text-base sm:text-lg text-slate-600 leading-[1.72]">
                An academic centre dedicated to the study, teaching, and
                research of Qur’anic knowledge — uniting classical scholarship
                with contemporary inquiry.
              </p>

              {/* Verified Departmental Statistics (Clean unboxed strip) */}
              <dl className="pt-7 border-t border-slate-200/90 flex items-start divide-x divide-slate-200/90 max-w-md">
                {ABOUT_STATS.filter(
                  (stat) => stat.value !== SITE_INFO.shortName
                ).map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={idx === 0 ? "pr-7 sm:pr-10" : "pl-7 sm:pl-10"}
                  >
                    <dd className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0f1729] tabular-nums">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 leading-snug">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              {/* Primary & Secondary Actions */}
              <div className="pt-1 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="/#academics"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white font-semibold text-xs uppercase tracking-[0.12em] px-5 py-3 transition-colors"
                >
                  <span>Explore Academics</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#f59e0b] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f1729] hover:text-[#b45309] underline underline-offset-4 decoration-slate-300 hover:decoration-[#e7b008] transition-colors"
                >
                  <span>Read Full Overview</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN — Refined Architectural Framed Emblem with Animated Perimeter Light */}
            <div className="lg:col-span-5">
              <figure className="emblem-plaque-wrap w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto">
                {/* Soft, restrained outer perimeter glow */}
                <div aria-hidden="true" className="emblem-plaque-aura" />

                {/* Thin illuminated outer border shell */}
                <div className="emblem-plaque-shell shadow-[0_24px_60px_-24px_rgba(15,23,41,0.12)]">
                  {/* Outer recessed gallery mat frame */}
                  <div className="relative z-10 rounded-[14.5px] bg-gradient-to-b from-slate-50 to-slate-100/80 p-2.5 sm:p-3">
                    {/* Inner pure-white emblem stage */}
                    <div className="rounded-xl bg-white border border-slate-200/75 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e7b008]/75 to-transparent"
                      />
                      <div className="px-8 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 flex items-center justify-center bg-white">
                        <img
                          src="/images/branding/dqrs-emblem.png"
                          alt="Official Emblem of the Department of Qur’an and Related Sciences (DQRS)"
                          width={1254}
                          height={1254}
                          loading="lazy"
                          decoding="async"
                          className="w-full max-w-[200px] sm:max-w-[230px] lg:max-w-[250px] aspect-square object-contain"
                        />
                      </div>
                      <figcaption className="px-5 sm:px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
                          {SITE_INFO.shortName}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                          Manoor, Kerala
                        </span>
                      </figcaption>
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DHDC Institutional Context + Vision & Mission (ASAS Soft-Tinted Alternating Editorial Band) */}
      <section
        id="institution"
        className="bg-slate-100/50 border-y border-slate-200/80 py-20 lg:py-24"
      >
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          {/* Split 1: Image Left / Copy Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200/90 bg-white">
                <img
                  src="/images/campus/siyyid-muhammadali-degree-block.webp"
                  alt="Siyyid Muhammadali Degree Block at Darul Hidaya Da’wa College"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                OUR INSTITUTION
              </span>
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f1729]">
                  Darul Hidaya Da’wa College
                </h2>
                <div
                  className="mt-3.5 h-[2px] w-12 bg-[#e7b008]"
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-[52ch] text-base sm:text-[17px] text-slate-600 leading-[1.75]">
                DQRS is an academic department of {SITE_INFO.collegeName},
                located in {SITE_INFO.locationShort}, and affiliated with{" "}
                {SITE_INFO.universityAffiliation}.
              </p>
            </div>
          </div>

          {/* Vision & Mission Integrated Without Box Clutter (Single source: VISION_MISSION) */}
          <div
            id="vision"
            className="pt-12 border-t border-slate-200/90"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                  {VISION_MISSION.vision.eyebrow}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1729]">
                  {VISION_MISSION.vision.headingPrefix}{" "}
                  <span className="text-[#b45309]">
                    {VISION_MISSION.vision.headingHighlight}
                  </span>
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {VISION_MISSION.vision.text}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                  {VISION_MISSION.mission.eyebrow}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1729]">
                  {VISION_MISSION.mission.headingPrefix}{" "}
                  <span className="text-[#b45309]">
                    {VISION_MISSION.mission.headingHighlight}
                  </span>
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {VISION_MISSION.mission.text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Scholarly Heritage — Fath-hu-Rahman fi Tafsir al-Qur’an */}
      {scholarlyHeritage && (
        <section
          id="research"
          className="bg-[#f8fafc] border-b border-slate-200/80 py-20 sm:py-24 lg:py-28"
        >
          <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              <div className="lg:col-span-4 space-y-3 lg:pt-2">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-[#e7b008] shrink-0"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">
                    {scholarlyHeritage.eyebrow}
                  </span>
                </div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                  {scholarlyHeritage.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-slate-200/90 lg:pl-12 xl:pl-14 space-y-5">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0f1729]">
                  {scholarlyHeritage.title}{" "}
                  <span className="text-[#b45309]">
                    {scholarlyHeritage.highlight}
                  </span>
                </h2>
                <p className="max-w-[58ch] text-base sm:text-lg text-slate-600 leading-[1.78]">
                  {scholarlyHeritage.description}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Departmental Programmes & Initiatives */}
      <section
        id="programmes"
        className="bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-slate-200/90">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#e7b008] shrink-0"
                />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">
                  PROGRAMMES &amp; INITIATIVES
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0f1729]">
                Learning Beyond the Classroom
              </h2>
            </div>

            <Link
              href="/events#pillars"
              className="group inline-flex items-center gap-2 shrink-0 text-sm font-semibold text-[#0f1729] hover:text-[#b45309] underline underline-offset-4 decoration-slate-300 hover:decoration-[#e7b008] transition-colors"
            >
              <span>Explore Programme Pillars &amp; Events</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#b45309] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="pt-10 sm:pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 xl:gap-x-16 gap-y-6 sm:gap-y-10">
            {DEPARTMENTAL_INITIATIVES.map((item) => (
              <article
                key={item.index}
                className="pb-6 sm:pb-0 border-b border-slate-100 sm:border-b-0 last:border-b-0 space-y-1.5"
              >
                <h3 className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.015em] text-[#0f1729]">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.subtitle}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Department Leadership & Core Committee */}
      <LeadershipSection />

      {/* 8. News & Events */}
      <NewsEventsSection />

      {/* 9. Contact Us */}
      <ContactSection />
    </>
  );
}
