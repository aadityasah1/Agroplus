import { Route } from "next";

import { ActionLink } from "@/components/shared/action-link";

export const EmptyState = ({
  title,
  description,
  actionLabel,
  href
}: {
  title: string;
  description: string;
  actionLabel?: string;
  href?: Route;
}) => (
  <div className="card-surface flex flex-col items-center gap-4 px-6 py-14 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
      <span className="text-2xl font-semibold">A</span>
    </div>
    <div className="space-y-2">
      <h3 className="text-2xl font-semibold text-slate-950">{title}</h3>
      <p className="max-w-md text-slate-600">{description}</p>
    </div>
    {actionLabel && href ? <ActionLink href={href}>{actionLabel}</ActionLink> : null}
  </div>
);
