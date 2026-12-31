import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ACADEMIC_DISCIPLINES, SITE_INFO, VISION_MISSION } from "@/data/dqrs";

export const metadata: Metadata = {
  title: "About DQRS",
  description:
    "Institutional affiliation, Vision, Mission, and Five Academic Disciplines of the Department of Qur’an and Related Sciences (DQRS), DHDC Manoor.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT THE DEPARTMENT"
        title={SITE_INFO.fullName}
        description={`An academic department of ${SITE_INFO.collegeName}, ${SITE_INFO.locationShort}.`}
      />

      {/* Institutional Introduction */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-sm">
              <img
                src="/images/campus/siyyid-muhammadali-degree-block.webp"
                alt="Siyyid Muhammadali Degree Block at Darul Hidaya Da’wa College"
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
                aria-hidden="true"
                className="mt-3.5 h-[2px] w-12 bg-[#e7b008]"
              />
            </div>
            <p className="max-w-[52ch] text-base sm:text-[17px] text-slate-600 leading-[1.75]">
              The {SITE_INFO.fullName} ({SITE_INFO.shortName}) is an academic
              department of {SITE_INFO.collegeName}, located in{" "}
              {SITE_INFO.locationShort}, and affiliated with{" "}
              {SITE_INFO.universityAffiliation}.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision"
        className="bg-slate-50/70 border-y border-slate-200/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-3.5">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                {VISION_MISSION.vision.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f1729]">
                {VISION_MISSION.vision.headingPrefix}{" "}
                <span className="text-[#b45309]">
                  {VISION_MISSION.vision.headingHighlight}
                </span>
              </h2>
              <p className="max-w-[52ch] text-base text-slate-600 leading-[1.75]">
                {VISION_MISSION.vision.text}
              </p>
            </div>

            <div className="space-y-3.5">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
                {VISION_MISSION.mission.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f1729]">
                {VISION_MISSION.mission.headingPrefix}{" "}
                <span className="text-[#b45309]">
                  {VISION_MISSION.mission.headingHighlight}
                </span>
              </h2>
              <p className="max-w-[52ch] text-base text-slate-600 leading-[1.75]">
                {VISION_MISSION.mission.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Academic Disciplines */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-site mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]">
              ACADEMIC AREAS
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0f1729]">
              Five Academic Disciplines
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Exploring the Qur’an through classical interpretation,
              foundational sciences, recitation traditions, language and
              contemporary inquiry.
            </p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {ACADEMIC_DISCIPLINES.map((d) => (
              <div
                key={d.index}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <span className="sm:col-span-1 font-display text-xl font-black text-[#e7b008]">
                  {d.index}
                </span>
                <div className="sm:col-span-11">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0f1729]">
                      {d.title}
                    </h3>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                      {d.kicker}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
