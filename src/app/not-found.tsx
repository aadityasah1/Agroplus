import { ActionLink } from "@/components/shared/action-link";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[60vh] items-center justify-center py-12">
      <div className="card-surface max-w-xl space-y-5 px-8 py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Not found</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
          This product or page is not available
        </h1>
        <p className="text-slate-600">
          Try heading back to the shop to continue browsing fresh groceries.
        </p>
        <ActionLink href="/shop">Return to shop</ActionLink>
      </div>
    </div>
  );
}
