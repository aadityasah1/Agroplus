"use client";

import { Button } from "@/components/shared/button";
import { useOrders } from "@/context/orders-context";
import { useProducts } from "@/context/products-context";
import { Order } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

const statusStyles: Record<Order["status"], string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Accepted: "bg-sky-50 text-sky-700 border-sky-100",
  Rejected: "bg-rose-50 text-rose-700 border-rose-100",
  Shipped: "bg-sky-50 text-sky-700 border-sky-100",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-100"
};

export const FarmerOrderCard = ({
  order,
  showActions = false
}: {
  order: Order;
  showActions?: boolean;
}) => {
  const { acceptOrder, rejectOrder } = useOrders();
  const { products } = useProducts();

  const orderItems = order.items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? `${product.name} x${item.quantity}` : null;
    })
    .filter(Boolean)
    .join(", ");

  return (
    <article className="card-surface space-y-5 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold text-slate-950">{order.customerName}</h3>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>
              {order.status}
            </span>
          </div>
          <p className="text-sm text-slate-500">{formatDate(order.placedAt)}</p>
          <p className="text-sm text-slate-600">{orderItems}</p>
        </div>
        <div className="text-left lg:text-right">
          <p className="text-sm text-slate-500">Order value</p>
          <p className="text-2xl font-semibold text-slate-950">{formatCurrency(order.total)}</p>
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600">
        <p className="font-medium text-slate-800">{order.addressLabel}</p>
        <p>
          {order.deliveryAddress.line1}, {order.deliveryAddress.city}, {order.deliveryAddress.state} -{" "}
          {order.deliveryAddress.pinCode}
        </p>
      </div>

      {showActions ? (
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => acceptOrder(order.id)}>Accept</Button>
          <Button variant="secondary" onClick={() => rejectOrder(order.id)}>
            Reject
          </Button>
        </div>
      ) : null}
    </article>
  );
};
