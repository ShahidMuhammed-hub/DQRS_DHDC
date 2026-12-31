import { ACADEMIC_LEADERSHIP } from "@/data/dqrs";

const PLACEHOLDER_MONOGRAMS: Record<string, string> = {
  principal: "P",
  "vice-principal": "VP",
};

export function AcademicLeadershipSection() {
  return (
    <div id="academic-leadership" className="mt-4 sm:mt-6">
      {/* Centered Institutional Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-2.5">
        <h2 className="font-display text-[1.6rem] sm:text-4xl lg:text-[44px] font-bold sm:font-extrabold tracking-tight text-white leading-tight">
          Academic Leadership
        </h2>
        <p className="text-slate-300 text-sm sm:text-lg leading-relaxed max-w-xl mx-auto">
          <span className="sm:hidden">
            Academic guidance and leadership at DQRS.
          </span>
          <span className="hidden sm:inline">
            Academic guidance and institutional leadership at the Department of
            Qur’an and Related Sciences.
          </span>
        </p>
      </div>

      {/* Mobile: HOD featured first on top + compact 2-column row for unavailable Principal & Vice Principal below; md+/Desktop: exact 3-column Principal | HOD | Vice Principal row */}
      <div className="mt-7 sm:mt-12 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-8 lg:gap-12 items-start">
        {ACADEMIC_LEADERSHIP.map((leader) => {
          const isFeatured = Boolean(leader.isFeatured);
          const monogram = PLACEHOLDER_MONOGRAMS[leader.id] ?? "";

          if (isFeatured) {
            return (
              <article
                key={leader.id}
                className="col-span-2 md:col-span-1 order-first md:order-none flex flex-col items-center text-center"
              >
                {/* Shared-height portrait slot aligns all three circle centres and label baselines on md+ */}
                <div className="md:h-[200px] lg:h-[232px] flex items-center justify-center">
                  <div className="w-[172px] h-[172px] sm:w-[216px] sm:h-[216px] md:w-[200px] md:h-[200px] lg:w-[232px] lg:h-[232px] aspect-square rounded-full p-[5px] border border-[#e7b008]/75 bg-[#080f1f] shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#0b1326] ring-1 ring-slate-800/90 flex items-end justify-center">
                      {leader.image && (
                        <img
                          src={leader.image}
                          alt={leader.alt ?? leader.name ?? leader.designation}
                          width={1137}
                          height={1383}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain object-bottom scale-[1.16] origin-bottom translate-y-[8%]"
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Centered HOD Name & Role */}
                <div className="mt-3.5 sm:mt-5 space-y-1 sm:space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e7b008]">
                    {leader.designation}
                  </p>
                  <h3 className="font-display text-lg sm:text-[22px] font-bold tracking-tight text-white leading-snug">
                    {leader.name}
                  </h3>
                </div>
              </article>
            );
          }

          return (
            <article
              key={leader.id}
              className="flex flex-col items-center text-center pt-4 md:pt-0 border-t md:border-t-0 border-slate-800/70"
            >
              {/* Compact circular monogram on mobile, full shared-height circle on md+ */}
              <div className="md:h-[200px] lg:h-[232px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 md:w-[172px] md:h-[172px] lg:w-[192px] lg:h-[192px] aspect-square rounded-full p-[3px] md:p-[5px] border border-[#e7b008]/35 md:border-[#e7b008]/40 bg-[#080f1f] shrink-0"
                >
                  <div className="w-full h-full rounded-full bg-[#0b1326] ring-1 ring-slate-800/90 flex items-center justify-center">
                    <span className="font-display text-sm md:text-2xl sm:text-[26px] font-semibold tracking-[0.08em] text-slate-400/80 select-none">
                      {monogram}
                    </span>
                  </div>
                </div>
              </div>

              {/* Centered Designation & Pending Notice */}
              <div className="mt-2.5 md:mt-5 space-y-0.5 md:space-y-1.5">
                <h3 className="text-[11px] md:text-xs font-bold uppercase tracking-[0.16em] md:tracking-[0.2em] text-[#e7b008]">
                  {leader.designation}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-snug md:leading-relaxed">
                  {leader.placeholderText ?? "Profile to be announced."}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
