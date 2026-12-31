"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px))] right-[calc(0.875rem+env(safe-area-inset-right,0px))] sm:bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:right-[calc(1.75rem+env(safe-area-inset-right,0px))] z-40 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#0f172a]/85 sm:bg-[#0f172a] hover:bg-[#1e293b] backdrop-blur-sm text-[#f59e0b] border border-slate-700/80 shadow-md sm:shadow-xl inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] focus-visible:ring-offset-2"
    >
      <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
    </button>
  );
}
