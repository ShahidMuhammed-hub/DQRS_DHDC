import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="leadership-dark-bg text-white py-16 lg:py-24 border-b border-slate-800">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-[#f59e0b] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <div className="max-w-3xl space-y-3">
          <span className="inline-block rounded-full bg-amber-500/15 border border-amber-400/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#f59e0b]">
            {eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
