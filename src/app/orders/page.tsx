"use client";

import { ActionLink } from "@/components/shared/action-link";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeader } from "@/components/shared/section-header";
import { useOrders } from "@/context/orders-context";
import { useProducts } from "@/context/products-context";
import { formatCurrency, formatDate } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Accepted: "bg-sky-50 text-sky-700 border-sky-100",
  Rejected: "bg-rose-50 text-rose-700 border-rose-100",
  Shipped: "bg-sky-50 text-sky-700 border-sky-100",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-100"
};

export default function OrdersPage() {
  const { orders } = useOrders();
  const { products } = useProducts();

  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <SectionHeader
        eyebrow="Orders"
        title="Track your recent grocery orders"
        description="A clean view of past AgroPlus purchases, delivery states, and quick reorder access."
      />

      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="Place your first AgroPlus order and it will show up here with live status updates."
          actionLabel="Start shopping"
          href="/shop"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const items = order.items
              .map((item) => {
                const product = products.find((entry) => entry.id === item.productId);
                return product
                  ? `${product.name} x${item.quantity} from ${product.farmer.farmName}`
                  : null;
              })
              .filter(Boolean)
              .join(", ");

            const primaryProduct = products.find((entry) => entry.id === order.items[0]?.productId);

            return (
              <article key={order.id} className="card-surface space-y-5 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-semibold text-slate-950">{order.id}</h2>
                      <span
                        className={`rounded-full border px-3 py-1 text-sm font-semibold ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-slate-600">Placed on {formatDate(order.placedAt)}</p>
                    <p className="text-sm text-slate-500">{order.addressLabel}</p>
                    <p className="text-sm text-slate-500">{order.customerName}</p>
                    {primaryProduct ? (
                      <p className="text-sm font-medium text-brand-700">
                        Seller - {primaryProduct.farmer.farmName}
                      </p>
                    ) : null}
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm text-slate-500">Order total</p>
                    <p className="text-2xl font-semibold text-slate-950">{formatCurrency(order.total)}</p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-sm text-slate-600">{items}</p>
                </div>

                <ActionLink href="/shop" variant="secondary">
                  Reorder essentials
                </ActionLink>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
