import { Product } from "@/lib/types";

const getInventoryState = (stock: number) => {
  if (stock === 0) {
    return {
      label: "Out of stock",
      bar: "bg-rose-500",
      badge: "bg-rose-50 text-rose-700 border-rose-100"
    };
  }

  if (stock <= 10) {
    return {
      label: "Low stock",
      bar: "bg-amber-500",
      badge: "bg-amber-50 text-amber-700 border-amber-100"
    };
  }

  return {
    label: "In stock",
    bar: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-100"
  };
};

export const FarmerInventoryCard = ({ product }: { product: Product }) => {
  const state = getInventoryState(product.stock);
  const progress = Math.min(100, product.stock);

  return (
    <article className="card-surface space-y-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{product.name}</h3>
          <p className="text-sm text-slate-500">{product.quantityLabel}</p>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${state.badge}`}>
          {state.label}
        </span>
      </div>
      <div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full ${state.bar}`} style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
          <span>{product.stock} units available</span>
          <span>{product.category}</span>
        </div>
      </div>
    </article>
  );
};
