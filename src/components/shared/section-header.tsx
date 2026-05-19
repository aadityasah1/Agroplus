import { Route } from "next";
import Link from "next/link";

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  actionLabel,
  href
}: {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
  href?: Route;
}) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl space-y-2">
      <p className="text-xs font-bold uppercase tracking-[0.32em] text-brand-700">{eyebrow}</p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
      <p className="text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
    {actionLabel && href ? (
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 transition-all duration-200 hover:text-brand-900 hover:gap-2.5"
      >
        {actionLabel}
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    ) : null}
  </div>
);
