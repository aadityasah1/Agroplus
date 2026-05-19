export const ProductCardSkeleton = () => (
  <div className="card-surface animate-pulse overflow-hidden p-4">
    <div className="h-48 rounded-[24px] bg-slate-100" />
    <div className="mt-4 h-4 w-24 rounded-full bg-slate-100" />
    <div className="mt-3 h-6 w-2/3 rounded-full bg-slate-100" />
    <div className="mt-3 h-4 w-full rounded-full bg-slate-100" />
    <div className="mt-2 h-4 w-4/5 rounded-full bg-slate-100" />
    <div className="mt-5 h-12 rounded-full bg-slate-100" />
  </div>
);

export const PageGridSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))}
  </div>
);
