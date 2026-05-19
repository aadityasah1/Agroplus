"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/shared/button";
import { LeafIcon, StarIcon } from "@/components/shared/icons";
import { ProductImage } from "@/components/shared/product-image";
import { useCart } from "@/context/cart-context";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    addToCart(product.id);
    window.setTimeout(() => setIsAdding(false), 620);
  };

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      {/* Low stock badge */}
      {product.stock <= 10 && product.stock > 0 && (
        <div className="absolute left-4 top-4 z-20">
          <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
            Only {product.stock} left
          </span>
        </div>
      )}

      <Link href={`/product/${product.id}`}>
        <ProductImage
          product={product}
          className="min-h-52 transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-4 space-y-3">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-category">{product.quantityLabel}</span>
          {product.organic && (
            <span className="badge-organic">
              <LeafIcon className="h-3 w-3" />
              Organic
            </span>
          )}
          {product.tags.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Name + description */}
        <div className="space-y-1">
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="text-lg font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-brand-700">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm leading-relaxed text-slate-500 line-clamp-2">{product.shortDescription}</p>
        </div>

        {/* Seller + rating */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/80 px-3 py-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-700">{product.farmer.farmName}</p>
            <p className="truncate text-[11px] text-slate-400">{product.farmer.location}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
            <StarIcon className="h-3.5 w-3.5 text-amber-500" />
            {product.rating}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div>
            <p className="text-xl font-bold tracking-tight text-slate-950">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs text-slate-400">per {product.unit}</p>
          </div>
          <Button
            onClick={handleAdd}
            className={`min-w-[120px] transition-all duration-300 ${
              isAdding
                ? "scale-95 bg-brand-700 shadow-glow-sm"
                : "hover:shadow-glow-sm"
            }`}
          >
            {isAdding ? "✓ Added" : "Add to cart"}
          </Button>
        </div>
      </div>
    </article>
  );
};
