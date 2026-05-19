"use client";

import { categories } from "@/lib/data";

type FilterSidebarProps = {
  category: string;
  organic: string;
  maxPrice: number;
  sort: string;
  onCategoryChange: (value: string) => void;
  onOrganicChange: (value: string) => void;
  onPriceChange: (value: number) => void;
  onSortChange: (value: string) => void;
};

const categoryEmojis: Record<string, string> = {
  Fruits: "🥭",
  Vegetables: "🥦",
  Grains: "🌾",
  Dairy: "🥛",
  Spices: "🌶️"
};

export const FilterSidebar = ({
  category,
  organic,
  maxPrice,
  sort,
  onCategoryChange,
  onOrganicChange,
  onPriceChange,
  onSortChange
}: FilterSidebarProps) => (
  <aside className="card-surface h-fit space-y-6 p-5">
    {/* Category */}
    <div className="space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-700">Category</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onCategoryChange("All")}
          className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 ${
            category === "All"
              ? "bg-brand-600 text-white shadow-glow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700"
          }`}
        >
          All
        </button>
        {categories.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onCategoryChange(item.name)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 ${
              category === item.name
                ? "bg-brand-600 text-white shadow-glow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            {categoryEmojis[item.name]} {item.name}
          </button>
        ))}
      </div>
    </div>

    <div className="h-px bg-slate-100" />

    {/* Price range */}
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-700">
          Max Price
        </p>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
          ₹{maxPrice}
        </span>
      </div>
      <input
        type="range"
        min={20}
        max={500}
        step={5}
        value={maxPrice}
        onChange={(event) => onPriceChange(Number(event.target.value))}
        className="w-full accent-brand-600"
      />
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>₹20</span>
        <span>₹500</span>
      </div>
    </div>

    <div className="h-px bg-slate-100" />

    {/* Organic filter */}
    <div className="space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-700">Organic</p>
      <div className="grid gap-2">
        {[
          { label: "All products", value: "all", emoji: "🛒" },
          { label: "Organic only", value: "organic", emoji: "🌿" },
          { label: "Non-organic", value: "non-organic", emoji: "🏷️" }
        ].map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
              organic === option.value
                ? "border-brand-300 bg-brand-50 text-brand-800"
                : "border-slate-200 text-slate-600 hover:border-brand-200 hover:bg-slate-50"
            }`}
          >
            <span>{option.emoji}</span>
            <span className="flex-1">{option.label}</span>
            <input
              type="radio"
              name="organic"
              value={option.value}
              checked={organic === option.value}
              onChange={(event) => onOrganicChange(event.target.value)}
              className="accent-brand-600"
            />
          </label>
        ))}
      </div>
    </div>

    <div className="h-px bg-slate-100" />

    {/* Sort */}
    <div className="space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-700">Sort by</p>
      <select
        value={sort}
        onChange={(event) => onSortChange(event.target.value)}
        className="input-premium"
      >
        <option value="popularity">🔥 Most Popular</option>
        <option value="price-asc">💰 Price: Low to High</option>
        <option value="rating">⭐ Highest Rated</option>
      </select>
    </div>
  </aside>
);
