"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/shared/button";
import { ProductCard } from "@/components/shared/product-card";
import { LeafIcon, StarIcon } from "@/components/shared/icons";
import { ProductImage } from "@/components/shared/product-image";
import { SectionHeader } from "@/components/shared/section-header";
import { useCart } from "@/context/cart-context";
import { useProducts } from "@/context/products-context";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export const ProductDetailsView = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const { getRelatedProducts } = useProducts();
  const [quantity, setQuantity] = useState(1);
  const related = getRelatedProducts(product);

  return (
    <div className="container-shell space-y-12 py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <ProductImage product={product} className="min-h-[420px]" />
          <div className="grid gap-3 sm:grid-cols-3">
            {product.tags.map((tag) => (
              <div
                key={tag}
                className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-800">{product.category}</span>
              {product.organic ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                  <LeafIcon className="h-3.5 w-3.5" />
                  Organic
                </span>
              ) : null}
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{product.name}</h1>
              <p className="mt-3 max-w-2xl text-lg text-slate-600">{product.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                <StarIcon className="h-4 w-4 text-amber-500" />
                {product.rating} ({product.reviews} reviews)
              </span>
              <span>{product.quantityLabel}</span>
              <span>{product.cityAvailability.length} cities supported</span>
            </div>
          </div>

          <div className="card-surface space-y-6 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-4xl font-semibold tracking-tight text-slate-950">
                  {formatCurrency(product.price)}
                </p>
                <p className="mt-1 text-sm text-slate-500">per {product.unit}</p>
              </div>
              <div className="rounded-3xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-800">
                Freshness packed at source
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="flex items-center gap-3 rounded-full border border-slate-200 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="h-10 w-10 rounded-full bg-slate-100 text-lg transition hover:bg-slate-200"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="min-w-10 text-center text-lg font-semibold text-slate-950">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="h-10 w-10 rounded-full bg-slate-100 text-lg transition hover:bg-slate-200"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <Button onClick={() => addToCart(product.id, quantity)} fullWidth className="h-14 text-base">
                Add {quantity} to cart
              </Button>
            </div>

            <div className="grid gap-4 rounded-[28px] border border-slate-200 bg-slate-50/80 p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Farmer info</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">Seller - {product.farmer.farmName}</p>
                <p className="text-slate-700">{product.farmer.name}</p>
                <p className="text-slate-600">{product.farmer.location}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Sourcing note</p>
                <p className="mt-3 text-slate-600">
                  Quality checked for freshness, packed in low-handling batches, and shipped with
                  city-aware routing.
                </p>
              </div>
            </div>
          </div>

          <div className="card-surface space-y-4 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Delivery promise</p>
            <p className="text-slate-600">
              Orders above Rs. 299 qualify for reduced delivery charges, and orders above Rs. 600
              receive free delivery in supported cities.
            </p>
            <Link href="/cart" className="text-sm font-semibold text-brand-700">
              View your cart
            </Link>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Related products"
          title="More from this category"
          description="Complement your basket with similar farmer-sourced products."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/90 p-4 backdrop-blur lg:hidden">
        <div className="container-shell flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-slate-950">{product.name}</p>
            <p className="text-sm text-slate-500">{formatCurrency(product.price)} each</p>
          </div>
          <Button onClick={() => addToCart(product.id, quantity)}>Add to cart</Button>
        </div>
      </div>
    </div>
  );
}
