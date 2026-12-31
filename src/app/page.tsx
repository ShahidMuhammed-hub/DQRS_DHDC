import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_STATS,
  FEATURED_RESEARCH,
  SITE_INFO,
  VISION_MISSION,
} from "@/data/dqrs";
import { HeroCarousel } from "@/components/HeroCarousel";
import { EditorialGeometricBackdrop } from "@/components/EditorialGeometricBackdrop";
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
        className="relative overflow-hidden editorial-ivory-surface border-b border-[#e6dfce]/85 pt-6 pb-10 sm:py-24 lg:py-28"
      >
        <EditorialGeometricBackdrop variant="intro" />
        <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-16 items-center">
            {/* LEFT COLUMN — Minimal Editorial Copy */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-7">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-5 sm:w-6 bg-[#e7b008] shrink-0"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-slate-500">
                  {SITE_INFO.collegeName}
                </span>
              </div>

              <h2 className="font-display text-[1.75rem] sm:text-5xl lg:text-[52px] xl:text-[58px] font-bold tracking-[-0.025em] sm:tracking-[-0.03em] leading-[1.12] sm:leading-[1.06] text-[#0f1729]">
                Department of{" "}
                <span className="gold-text-gradient">
                  Qur’an and Related Sciences
                </span>
              </h2>

              <p className="max-w-[42ch] sm:max-w-[48ch] text-[15px] sm:text-lg text-slate-600 leading-[1.65] sm:leading-[1.72]">
                <span className="sm:hidden">
                  An academic centre dedicated to Qur’anic study, teaching and
                  research — uniting classical scholarship with contemporary
                  inquiry.
                </span>
                <span className="hidden sm:inline">
                  An academic centre dedicated to the study, teaching, and
                  research of Qur’anic knowledge — uniting classical scholarship
                  with contemporary inquiry.
                </span>
              </p>

              {/* Verified Departmental Statistics (Balanced 2-column strip on mobile without label crowding) */}
              <dl className="pt-4 sm:pt-7 border-t border-[#e2dac4]/90 grid grid-cols-2 sm:flex sm:items-start divide-x divide-[#e2dac4]/90 max-w-md">
                {ABOUT_STATS.filter(
                  (stat) => stat.value !== SITE_INFO.shortName
                ).map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={
                      idx === 0
                        ? "pr-4 sm:pr-10 min-w-0"
                        : "pl-4 sm:pl-10 min-w-0"
                    }
                  >
                    <dd className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-[#0f1729] tabular-nums">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] text-slate-500 leading-snug">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              {/* Primary & Secondary Actions */}
              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-x-7 sm:gap-y-4">
                <Link
                  href="/#academics"
                  className="group min-h-[44px] inline-flex items-center gap-2 sm:gap-2.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white font-semibold text-xs uppercase tracking-[0.1em] sm:tracking-[0.12em] px-4 py-2.5 sm:px-5 sm:py-3 transition-colors"
                >
                  <span>Explore Academics</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#f59e0b] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-semibold text-[#0f1729] hover:text-[#b45309] underline underline-offset-4 decoration-slate-300 hover:decoration-[#e7b008] transition-colors"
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
              <figure className="emblem-plaque-wrap w-full max-w-[260px] sm:max-w-[380px] lg:max-w-[420px] mx-auto">
                {/* Soft, restrained outer perimeter glow */}
                <div aria-hidden="true" className="emblem-plaque-aura" />

                {/* Thin illuminated outer border shell */}
                <div className="emblem-plaque-shell shadow-[0_24px_60px_-24px_rgba(15,23,41,0.12)]">
                  {/* Outer recessed gallery mat frame */}
                  <div className="relative z-10 rounded-[14.5px] bg-gradient-to-b from-slate-50 to-slate-100/80 p-2 sm:p-3">
                    {/* Inner pure-white emblem stage */}
                    <div className="rounded-xl bg-white border border-slate-200/75 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e7b008]/75 to-transparent"
                      />
                      <div className="px-6 py-6 sm:px-10 sm:py-12 lg:px-12 lg:py-14 flex items-center justify-center bg-white">
                        <img
                          src={SITE_INFO.emblem}
                          alt={SITE_INFO.emblemAlt}
                          width={552}
                          height={1475}
                          loading="lazy"
                          decoding="async"
                          className="h-[150px] sm:h-[230px] lg:h-[250px] w-auto object-contain"
                        />
                      </div>
                      <figcaption className="px-4 sm:px-6 py-2.5 sm:py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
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

      {/* 3. DHDC Institutional Context + Vision & Mission (Warm Ivory Editorial Band) */}
      <section
        id="institution"
        className="relative overflow-hidden editorial-ivory-surface-alt border-b border-[#e5dec9]/90 py-10 sm:py-20 lg:py-24"
      >
        <EditorialGeometricBackdrop variant="institution" />
        <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-16">
          {/* Split 1: Image Left / Copy Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-14 items-center">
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

            <div className="lg:col-span-6 space-y-3 sm:space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                OUR INSTITUTION
              </span>
              <div>
                <h2 className="font-display text-[1.6rem] sm:text-4xl font-bold tracking-tight text-[#0f1729] leading-tight">
                  Darul Hidaya Da’wa College
                </h2>
                <div
                  className="mt-2.5 sm:mt-3.5 h-[2px] w-12 bg-[#e7b008]"
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-[46ch] sm:max-w-[52ch] text-[15px] sm:text-[17px] text-slate-600 leading-[1.65] sm:leading-[1.75]">
                <span className="sm:hidden">
                  DQRS is an academic department of Darul Hidaya Da’wa College,
                  Manoor, Kerala, affiliated with Darul Huda Islamic University,
                  Chemmad.
                </span>
                <span className="hidden sm:inline">
                  DQRS is an academic department of {SITE_INFO.collegeName},
                  located in {SITE_INFO.locationShort}, and affiliated with{" "}
                  {SITE_INFO.universityAffiliation}.
                </span>
              </p>
            </div>
          </div>

          {/* Vision & Mission Integrated Without Box Clutter (Single source: VISION_MISSION) */}
          <div
            id="vision"
            className="pt-7 sm:pt-12 border-t border-[#e2dac4]/90"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 lg:gap-16">
              <div className="space-y-2 sm:space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                  {VISION_MISSION.vision.eyebrow}
                </span>
                <h3 className="font-display text-[1.4rem] sm:text-3xl font-bold text-[#0f1729] leading-snug">
                  {VISION_MISSION.vision.headingPrefix}{" "}
                  <span className="text-[#b45309]">
                    {VISION_MISSION.vision.headingHighlight}
                  </span>
                </h3>
                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  <span className="sm:hidden">
                    {VISION_MISSION.vision.mobileText}
                  </span>
                  <span className="hidden sm:inline">
                    {VISION_MISSION.vision.text}
                  </span>
                </p>
              </div>

              <div className="pt-5 sm:pt-0 border-t sm:border-t-0 border-[#e2dac4]/70 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                  {VISION_MISSION.mission.eyebrow}
                </span>
                <h3 className="font-display text-[1.4rem] sm:text-3xl font-bold text-[#0f1729] leading-snug">
                  {VISION_MISSION.mission.headingPrefix}{" "}
                  <span className="text-[#b45309]">
                    {VISION_MISSION.mission.headingHighlight}
                  </span>
                </h3>
                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  <span className="sm:hidden">
                    {VISION_MISSION.mission.mobileText}
                  </span>
                  <span className="hidden sm:inline">
                    {VISION_MISSION.mission.text}
                  </span>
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
          className="bg-[#f8fafc] py-10 sm:py-24 lg:py-28"
        >
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            {/* Subtle top horizontal warm-gold hairline accent */}
            <div aria-hidden="true" className="mb-6 sm:mb-12 flex items-center">
              <span className="h-px w-14 bg-[#d4a017]/80 shrink-0" />
              <span className="h-px flex-1 bg-slate-200/75" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-start">
              <div className="lg:col-span-4 flex items-start">
                <div className="w-full sm:max-w-[340px] lg:max-w-full rounded-lg bg-[#faf7f0] border border-[#e5dfd2]/90 px-5 py-4 sm:px-7 sm:py-5 flex items-center justify-center">
                  <img
                    src="/images/branding/fath-hur-rahman-logo.png"
                    alt="Fath-hur Rahman — Centre of Excellence for Qur’anic Studies"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="block w-full max-w-[260px] sm:max-w-[290px] lg:max-w-[320px] h-auto object-contain mix-blend-multiply select-none"
                  />
                </div>
              </div>

              <div className="relative lg:col-span-8 lg:border-l lg:border-slate-200/90 lg:pl-12 xl:pl-14 space-y-3 sm:space-y-5">
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -left-px top-0 h-14 w-px bg-[#d4a017]/85"
                />
                <h2 className="font-display text-[1.6rem] sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] sm:tracking-[-0.025em] leading-[1.15] sm:leading-[1.12] text-[#0f1729]">
                  {scholarlyHeritage.title}{" "}
                  <span className="text-[#b45309]">
                    {scholarlyHeritage.highlight}
                  </span>
                </h2>
                <p className="max-w-[50ch] sm:max-w-[58ch] text-[15px] sm:text-lg text-slate-600 leading-[1.68] sm:leading-[1.78]">
                  <span className="sm:hidden">
                    {scholarlyHeritage.mobileDescription ??
                      scholarlyHeritage.description}
                  </span>
                  <span className="hidden sm:inline">
                    {scholarlyHeritage.description}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Academic Leadership & Core Committee (Unified Dark Navy Section) */}
      <LeadershipSection />

      {/* 8. News & Events */}
      <NewsEventsSection />

      {/* 9. Contact Us */}
      <ContactSection />
    </>
  );
}
