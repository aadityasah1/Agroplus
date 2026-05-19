import { PageGridSkeleton } from "@/components/shared/loading-skeleton";

export default function Loading() {
  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <div className="card-surface animate-pulse p-8">
        <div className="h-5 w-40 rounded-full bg-slate-100" />
        <div className="mt-4 h-12 max-w-2xl rounded-full bg-slate-100" />
        <div className="mt-4 h-5 max-w-xl rounded-full bg-slate-100" />
      </div>
      <PageGridSkeleton />
    </div>
  );
}
