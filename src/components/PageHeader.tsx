import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="leadership-dark-bg text-white py-10 sm:py-16 lg:py-24 border-b border-slate-800">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 py-2 -my-2 sm:py-0 sm:my-0 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-[#f59e0b] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <div className="max-w-3xl space-y-2.5 sm:space-y-3">
          <span className="inline-block rounded-full bg-amber-500/15 border border-amber-400/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#f59e0b]">
            {eyebrow}
          </span>
          <h1 className="font-display text-[1.85rem] sm:text-5xl font-bold sm:font-extrabold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
