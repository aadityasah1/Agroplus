"use client";

import Link from "next/link";

import { Button } from "@/components/shared/button";
import { ProductImage } from "@/components/shared/product-image";
import { useCart } from "@/context/cart-context";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export const CartItemCard = ({ product, quantity }: { product: Product; quantity: number }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <article className="card-surface grid gap-5 p-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:p-5">
      <ProductImage product={product} className="min-h-44" />
      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Link href={`/product/${product.id}`}>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{product.name}</h3>
              </Link>
              <p className="mt-1 text-sm text-slate-600">{product.shortDescription}</p>
            </div>
            <p className="text-xl font-semibold text-slate-950">{formatCurrency(product.price * quantity)}</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-slate-500">
            <span>{product.quantityLabel}</span>
            <span>&bull;</span>
            <span>Seller - {product.farmer.farmName}</span>
            <span>&bull;</span>
            <span>{product.farmer.name}</span>
            <span>&bull;</span>
            <span>{product.farmer.location}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 rounded-full border border-slate-200 px-3 py-2">
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="h-9 w-9 rounded-full bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200"
              aria-label={`Decrease quantity of ${product.name}`}
            >
              -
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-slate-900">{quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="h-9 w-9 rounded-full bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200"
              aria-label={`Increase quantity of ${product.name}`}
            >
              +
            </button>
          </div>

          <Button variant="ghost" onClick={() => removeFromCart(product.id)} className="px-0">
            Remove
          </Button>
        </div>
      </div>
    </article>
  );
};
