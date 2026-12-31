import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_COMMITTEE, SITE_INFO } from "@/data/dqrs";

interface LeadershipSectionProps {
  showViewAllLink?: boolean;
}

export function LeadershipSection({
  showViewAllLink = false,
}: LeadershipSectionProps) {
  return (
    <section
      id="leaders"
      className="leadership-dark-bg text-white py-20 lg:py-28 border-y border-slate-800"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (ASAS Leadership Band Pattern) */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-amber-500/15 border border-amber-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f59e0b]">
            ACADEMIC YEAR {SITE_INFO.academicYear}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Department Leadership &amp; Core Committee
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            The approved departmental committee coordinating academic
            programmes, student initiatives, and scholarly engagement for{" "}
            {SITE_INFO.academicYear}.
          </p>
        </div>

        {/* Rule Label */}
        <div className="mt-14 mb-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#f59e0b]">
            CORE COMMITTEE · {SITE_INFO.academicYear}
          </span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        {/* COR-01: 5-Column Balanced Desktop Grid (2 rows of 5) with native-scale portrait frame (142x196px) to avoid >2x upscaling */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {CORE_COMMITTEE.map((member) => (
            <article
              key={member.id}
              className="group rounded-2xl bg-slate-900/75 border border-slate-800/90 hover:border-[#f59e0b]/50 p-4 sm:p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-[132px] h-[184px] sm:w-[142px] sm:h-[196px] rounded-xl overflow-hidden bg-slate-950 ring-1 ring-[#f59e0b]/30 group-hover:ring-[#f59e0b]/70 shadow-md shrink-0 transition-all">
                <img
                  src={member.image}
                  alt={member.alt}
                  width={142}
                  height={196}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 space-y-1">
                <h3 className="font-display text-sm sm:text-base font-semibold text-white leading-snug">
                  {member.name}
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#f59e0b]">
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Honest Academic Note (No invented faculty/HOD names) */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-800/80 text-sm text-slate-400">
          <p>
            Faculty advisor and Head of Department (HOD) directory entries will
            be published upon official institutional confirmation.
          </p>
          {showViewAllLink && (
            <Link
              href="/leaders"
              className="group inline-flex items-center gap-2 shrink-0 text-xs font-bold uppercase tracking-wider text-[#f59e0b] hover:text-amber-300 transition-colors"
            >
              <span>Committee Directory</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
