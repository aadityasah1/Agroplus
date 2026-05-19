"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeader } from "@/components/shared/section-header";
import { FilterSidebar } from "@/components/shop/filter-sidebar";
import { useProducts } from "@/context/products-context";
import { useStore } from "@/context/store-context";
import { Product } from "@/lib/types";
import { filterProducts } from "@/lib/utils";

const sortProducts = (items: Product[], sort: string) => {
  const sorted = [...items];

  if (sort === "price-asc") {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sort === "rating") {
    return sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted.sort((a, b) => b.popularity - a.popularity);
};

export default function ShopPage() {
  const searchParams = useSearchParams();
  const { products } = useProducts();
  const { selectedCity, globalSearch } = useStore();
  const [search, setSearch] = useState(searchParams.get("q") ?? globalSearch);
  const [category, setCategory] = useState(searchParams.get("category") ?? "All");
  const [organic, setOrganic] = useState(searchParams.get("organic") ?? "all");
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState(searchParams.get("sort") ?? "popularity");

  useEffect(() => {
    if (globalSearch) {
      setSearch(globalSearch);
    }
  }, [globalSearch]);

  const filtered = useMemo(() => {
    const scoped = filterProducts({
      items: products,
      search,
      category,
      organic,
      maxPrice,
      city: selectedCity
    });

    return sortProducts(scoped, sort);
  }, [category, maxPrice, organic, products, search, selectedCity, sort]);

  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <SectionHeader
        eyebrow="Shop"
        title={`Shop groceries in ${selectedCity}`}
        description="Filter by category, budget, or organic preference and discover products sourced from Indian farmers."
      />

      <div className="grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
        <FilterSidebar
          category={category}
          organic={organic}
          maxPrice={maxPrice}
          sort={sort}
          onCategoryChange={setCategory}
          onOrganicChange={setOrganic}
          onPriceChange={setMaxPrice}
          onSortChange={setSort}
        />

        <div className="space-y-5">
          <div className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by product, category, or farmer"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-300 sm:max-w-md"
            />
            <p className="text-sm text-slate-500">{filtered.length} products available</p>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No products match these filters"
              description="Try widening the price range, switching the city, or clearing the organic filter to see more options."
              actionLabel="Back to full shop"
              href="/shop"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
