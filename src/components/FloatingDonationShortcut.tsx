"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HeartHandshake, QrCode, X } from "lucide-react";

/**
 * Official DQRS Google Pay QR asset path.
 * To publish the live QR code, place the department-provided image at:
 *   public/images/donation/gpay-qr.png
 * No code edits are required once the verified file is added and the app is rebuilt.
 */
export const OFFICIAL_DONATION_QR_PATH = "/images/donation/gpay-qr.png";

interface FloatingDonationShortcutProps {
  /**
   * Checked on the server in RootLayout so no missing-image 404 or broken <img>
   * is rendered before the official department QR image is placed in public/.
   */
  hasOfficialQrImage?: boolean;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function FloatingDonationShortcut({
  hasOfficialQrImage = false,
}: FloatingDonationShortcutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [qrLoadFailed, setQrLoadFailed] = useState(false);

  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const showOfficialQr = hasOfficialQrImage && !qrLoadFailed;

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Ensure the modal closes cleanly if navigation occurs via browser history
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Manage body scroll lock, keyboard focus trapping, Escape key, and focus restoration
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Move focus into the dialog
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialog.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialog.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  return (
    <>
      {/* Persistent Fixed Bottom-Right Donation Shortcut (compact 40x40px tucked in corner on mobile, 56x56px on sm+/desktop) */}
      <div
        className="group fixed z-40 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] right-[calc(0.75rem+env(safe-area-inset-right,0px))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:right-[calc(1.5rem+env(safe-area-inset-right,0px))] flex items-center"
      >
        {/* Accessible Tooltip ("Support DQRS") */}
        <span
          id="dqrs-floating-donation-tooltip"
          role="tooltip"
          className="pointer-events-none mr-3 hidden sm:inline-flex items-center rounded-full bg-[#0f1729] text-white border border-[#d4a017]/40 px-3 py-1.5 text-xs font-medium tracking-[0.02em] shadow-lg whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 motion-reduce:transition-none motion-reduce:translate-x-0"
        >
          Support DQRS
        </span>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Support DQRS"
          aria-describedby="dqrs-floating-donation-tooltip"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="dqrs-floating-donation-modal"
          title="Support DQRS"
          className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0f1729]/90 sm:bg-[#0f1729] hover:bg-[#16223d] backdrop-blur-sm text-[#e7b008] hover:text-[#f59e0b] border border-[#d4a017]/55 hover:border-[#e7b008] shadow-md sm:shadow-[0_10px_28px_-6px_rgba(15,23,41,0.48)] hover:shadow-[0_14px_32px_-6px_rgba(15,23,41,0.58)] inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b008] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <HeartHandshake
            className="w-[18px] h-[18px] sm:w-6 sm:h-6"
            strokeWidth={1.85}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Global Donation Modal */}
      {isOpen && (
        <div
          id="dqrs-floating-donation-modal"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#0f1729]/72 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none"
          onClick={closeModal}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dqrs-donation-modal-title"
            aria-describedby="dqrs-donation-modal-description"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[430px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-[#e5dfd2] shadow-[0_24px_64px_-16px_rgba(15,23,41,0.45)] text-center"
          >
            {/* Subtle Institutional Top Accent Line */}
            <div
              className="h-1 w-full bg-gradient-to-r from-[#0f1729] via-[#d4a017] to-[#0f1729]"
              aria-hidden="true"
            />

            <div className="relative p-6 sm:p-8">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close donation dialog"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-[#0f1729] hover:bg-[#faf7f0] border border-transparent hover:border-[#e5dfd2] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a017] focus-visible:ring-offset-2"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="space-y-2.5 px-6 sm:px-4 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#b45309]">
                  <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Support DQRS</span>
                </span>
                <h2
                  id="dqrs-donation-modal-title"
                  className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[#0f1729] leading-snug"
                >
                  Support Qur’anic Education
                </h2>
                <p
                  id="dqrs-donation-modal-description"
                  className="text-sm text-slate-600 leading-relaxed"
                >
                  Contribute towards academic programmes, scholarly activities
                  and the continued development of the Department of Qur’an and
                  Related Sciences.
                </p>
              </div>

              {/* Dedicated Official Google Pay QR Area */}
              <div className="mt-6 mb-5 mx-auto w-full max-w-[260px] rounded-2xl bg-[#faf7f0] border border-[#e5dfd2] p-4 sm:p-5">
                {showOfficialQr ? (
                  <div className="aspect-square w-full rounded-xl bg-white border border-slate-200/80 p-3 flex items-center justify-center">
                    <img
                      src={OFFICIAL_DONATION_QR_PATH}
                      alt="Official DQRS Google Pay Donation QR Code"
                      onError={() => setQrLoadFailed(true)}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    data-qr-slot="official-gpay-qr-placeholder"
                    className="aspect-square w-full rounded-xl border border-dashed border-[#c9b992] bg-white/85 px-5 py-6 flex flex-col items-center justify-center gap-3"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#faf7f0] border border-[#e5dfd2] text-[#0f1729]/70 inline-flex items-center justify-center">
                      <QrCode className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0f1729]">
                        Official Google Pay QR
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        The official DQRS Google Pay QR code will be displayed
                        here once published.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pt-4 border-t border-slate-100">
                Thank you for supporting Qur’anic education and scholarship at
                DQRS, Darul Hidaya Da’wa College.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
