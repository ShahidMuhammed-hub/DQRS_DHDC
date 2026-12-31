"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  HeartHandshake,
  Instagram,
  Mail,
  MapPin,
  QrCode,
  X,
} from "lucide-react";
import { SITE_INFO } from "@/data/dqrs";

const ENQUIRY_MAILTO = `mailto:${SITE_INFO.email}?subject=Enquiry%20—%20Department%20of%20Qur'an%20and%20Related%20Sciences`;

interface ContactSectionProps {
  showHeader?: boolean;
}

export function ContactSection({ showHeader = true }: ContactSectionProps) {
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const donateTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isDonateOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        donateTriggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDonateOpen(false);
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDonateOpen]);

  return (
    <section
      id="contact"
      className={`bg-white border-t border-slate-200/80 ${
        showHeader
          ? "py-12 sm:py-20 lg:py-28"
          : "py-10 sm:py-20 lg:py-24"
      }`}
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-12">
        {showHeader && (
          <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <span className="inline-block rounded-full bg-[#0f1729]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0f1729]">
              GET CONNECTED
            </span>
            <h2 className="font-display text-[1.65rem] sm:text-4xl lg:text-5xl font-bold sm:font-extrabold tracking-tight text-[#0f1729] leading-tight">
              Contact <span className="gold-text-gradient">DQRS</span>
            </h2>
            <p className="hidden sm:block text-slate-600 text-base sm:text-lg">
              Connect directly with the {SITE_INFO.fullName} at{" "}
              {SITE_INFO.collegeName}.
            </p>
          </div>
        )}

        {/* Unified Institutional Contact Panel */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-[#f8fafc] border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-slate-200/80">
              <div className="space-y-2 sm:space-y-2.5 max-w-2xl">
                <span className="inline-block rounded-full bg-[#0f1729]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f1729]">
                  DEPARTMENT CONTACT
                </span>
                <h3 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#0f1729] leading-snug">
                  {SITE_INFO.fullName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {SITE_INFO.collegeName} &middot; {SITE_INFO.locationShort}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <a
                  href={ENQUIRY_MAILTO}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#e7b008] hover:bg-[#f59e0b] text-[#0f1729] font-bold text-sm px-5 py-3 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1729]"
                >
                  <span>Send Email Enquiry</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#0f1729] font-semibold text-sm px-5 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f1729]"
                >
                  <MapPin
                    className="w-4 h-4 text-[#b45309]"
                    aria-hidden="true"
                  />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-[#b45309] inline-flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                    Campus &amp; Address
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#0f1729]">
                    {SITE_INFO.collegeName}
                  </p>
                  <p className="text-sm text-slate-600">
                    {SITE_INFO.locationShort}
                  </p>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-2.5 -my-2 sm:py-0.5 sm:my-0 text-xs font-semibold text-[#b45309] hover:text-[#0f1729] transition-colors"
                  >
                    <span>View Campus Location on Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-[#b45309] inline-flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                    Official Email
                  </p>
                  <a
                    href={ENQUIRY_MAILTO}
                    className="inline-block py-2 -my-1.5 sm:py-0 sm:my-0 text-[13px] sm:text-base font-semibold text-[#0f1729] hover:text-[#b45309] transition-colors break-words"
                  >
                    {SITE_INFO.email}
                  </a>
                  <p className="hidden sm:block text-sm text-slate-600">
                    For academic, departmental and scholarly enquiries.
                  </p>
                  <div className="pt-1 sm:pt-1.5">
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 py-2.5 -my-2 sm:py-0 sm:my-0 text-xs font-medium text-slate-500 hover:text-[#0f1729] transition-colors"
                    >
                      <Instagram
                        className="w-3.5 h-3.5 text-[#b45309] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{SITE_INFO.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Support DQRS — Donation Banner */}
        <div className="max-w-4xl mx-auto rounded-2xl leadership-dark-bg text-white p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 border border-slate-800 shadow-lg">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[#f59e0b] inline-flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1 sm:space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#f59e0b]">
                SUPPORT DQRS
              </span>
              <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                Support Qur’anic Education
              </h3>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                <span className="sm:hidden">
                  Support academic programmes and Qur’anic scholarship at DQRS.
                </span>
                <span className="hidden sm:inline">
                  Contribute towards academic programmes, scholarly activities
                  and the continued development of the Department of Qur’an and
                  Related Sciences.
                </span>
              </p>
            </div>
          </div>

          <button
            ref={donateTriggerRef}
            type="button"
            onClick={() => setIsDonateOpen(true)}
            className="min-h-[44px] w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e7b008] hover:bg-[#f59e0b] text-[#0f1729] font-bold text-xs sm:text-sm uppercase tracking-[0.08em] px-6 py-3 sm:py-3.5 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1729]"
          >
            <span>DONATE NOW</span>
          </button>
        </div>
      </div>

      {/* Shared Donation QR Placeholder Modal */}
      {isDonateOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0f1729]/70 backdrop-blur-sm"
          onClick={() => setIsDonateOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donate-modal-title"
            aria-describedby="donate-modal-description"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 text-center"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsDonateOpen(false)}
              aria-label="Close donation modal"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-[#0f1729] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="space-y-2 px-6 sm:px-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#b45309]">
                MAKE A CONTRIBUTION
              </span>
              <h3
                id="donate-modal-title"
                className="font-display text-2xl font-bold text-[#0f1729]"
              >
                Scan to Donate
              </h3>
              <p
                id="donate-modal-description"
                className="text-sm text-slate-600 leading-relaxed"
              >
                Use Google Pay or a compatible UPI application to contribute to
                DQRS.
              </p>
            </div>

            {/* QR Placeholder Container — replace interior with verified QR <img> when ready */}
            <div className="mt-6 mb-6 mx-auto aspect-square w-full max-w-[232px] rounded-2xl border border-dashed border-slate-300 bg-[#f8fafc] p-6 flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 text-slate-400 inline-flex items-center justify-center shadow-sm">
                <QrCode className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed max-w-[180px]">
                Google Pay QR code will be available here soon.
              </p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed pt-4 border-t border-slate-100">
              Thank you for supporting Qur’anic education and scholarship.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
