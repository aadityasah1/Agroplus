import { PageGridSkeleton } from "@/components/shared/loading-skeleton";

export default function ProductLoading() {
  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="card-surface h-[420px] animate-pulse bg-slate-100" />
        <div className="card-surface h-[420px] animate-pulse bg-slate-100" />
      </div>
      <PageGridSkeleton />
    </div>
  );
}
