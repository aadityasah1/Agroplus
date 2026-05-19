"use client";

import { CartItemCard } from "@/components/cart/cart-item";
import { ActionLink } from "@/components/shared/action-link";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeader } from "@/components/shared/section-header";
import { useCart } from "@/context/cart-context";
import { useProducts } from "@/context/products-context";
import { Product } from "@/lib/types";
import { deliveryCharge, formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, subtotal } = useCart();
  const { products } = useProducts();

  const lineItems = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter(Boolean) as Array<{ product: Product; quantity: number }>;

  const charges = deliveryCharge(subtotal);
  const total = subtotal + charges;

  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <SectionHeader
        eyebrow="Cart"
        title="Your AgroPlus basket"
        description="Review items, update quantities, and check delivery pricing before checkout."
      />

      {lineItems.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Start exploring farm-fresh essentials and add a few favourites to your basket."
          actionLabel="Browse shop"
          href="/shop"
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-4">
            {lineItems.map(({ product, quantity }) => (
              <CartItemCard key={product.id} product={product} quantity={quantity} />
            ))}
          </div>

          <aside className="card-surface sticky top-28 h-fit space-y-6 p-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Summary</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Order total</h2>
            </div>

            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery charges</span>
                <span className="font-semibold text-slate-900">
                  {charges === 0 ? "Free" : formatCurrency(charges)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base">
                <span className="font-semibold text-slate-950">Total payable</span>
                <span className="font-semibold text-slate-950">{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-900">
              Spend {formatCurrency(Math.max(0, 600 - subtotal))} more to unlock free delivery.
            </div>

            <ActionLink href="/checkout" fullWidth className="h-14 text-base">
              Proceed to checkout
            </ActionLink>
          </aside>
        </div>
      )}
    </div>
  );
}
