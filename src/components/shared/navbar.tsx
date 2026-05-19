"use client";

import Link from "next/link";
import { Route } from "next";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";

import { CartIcon, LocationIcon, SearchIcon } from "@/components/shared/icons";
import { useCart } from "@/context/cart-context";
import { useProducts } from "@/context/products-context";
import { useStore } from "@/context/store-context";
import { indiaCities } from "@/lib/data";

const navLinks = [
  { label: "Shop", href: "/shop" as Route },
  { label: "Orders", href: "/orders" as Route },
  { label: "Profile", href: "/profile" as Route }
];

export const Navbar = () => {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { products } = useProducts();
  const { selectedCity, setSelectedCity, globalSearch, setGlobalSearch } = useStore();
  const [isFocused, setIsFocused] = useState(false);

  const suggestions = useMemo(() => {
    const term = globalSearch.trim().toLowerCase();

    if (!term) {
      return [];
    }

    return products
      .filter((product) => product.cityAvailability.includes(selectedCity))
      .filter((product) => product.name.toLowerCase().includes(term))
      .slice(0, 6);
  }, [globalSearch, products, selectedCity]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 shadow-[0_1px_20px_-8px_rgba(20,132,58,0.15)] backdrop-blur-xl">
      <div className="container-shell flex flex-col gap-3 py-3">
        {/* Top row: Logo + Search + Cart */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white shadow-glow-sm transition-transform duration-200 group-hover:scale-105">
              A+
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-950">AgroPlus</p>
              <p className="text-xs font-medium text-slate-400">Fresh from Indian farms</p>
            </div>
          </Link>

          {/* Search row */}
          <div className="grid gap-3 sm:grid-cols-[190px_minmax(0,1fr)_auto] lg:min-w-[60%]">
            {/* City selector */}
            <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm text-slate-700 shadow-sm transition hover:border-brand-300 hover:bg-white">
              <LocationIcon className="h-4 w-4 shrink-0 text-brand-600" />
              <select
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value as (typeof indiaCities)[number])}
                className="w-full bg-transparent text-sm font-medium outline-none"
              >
                {indiaCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            {/* Search */}
            <div className="relative">
              <label className={`flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 transition-all duration-200 ${
                isFocused
                  ? "border-brand-400 bg-white shadow-[0_0_0_4px_rgba(20,132,58,0.1)]"
                  : "border-slate-200/80 bg-white/80 shadow-sm hover:border-brand-200"
              }`}>
                <SearchIcon className={`h-4 w-4 shrink-0 transition-colors ${isFocused ? "text-brand-600" : "text-slate-400"}`} />
                <input
                  value={globalSearch}
                  onChange={(event) => setGlobalSearch(event.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => window.setTimeout(() => setIsFocused(false), 150)}
                  placeholder="Search fruits, vegetables, dairy…"
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
                {globalSearch && (
                  <button
                    type="button"
                    onClick={() => setGlobalSearch("")}
                    className="rounded-full p-0.5 text-slate-400 hover:text-slate-600"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </label>

              {/* Suggestions dropdown */}
              {isFocused && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 animate-scale-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  {suggestions.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => {
                        setIsFocused(false);
                        setGlobalSearch("");
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-brand-50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{product.name}</p>
                        <p className="text-xs text-slate-400">
                          {product.quantityLabel} · {product.category}
                        </p>
                      </div>
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                        View
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-glow-sm"
            >
              <CartIcon className="h-5 w-5 text-brand-700" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white shadow-sm">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-0.5 text-sm font-medium">
          <Link
            href="/"
            className={`rounded-full px-4 py-1.5 transition-all duration-200 ${
              pathname === "/"
                ? "bg-brand-600 text-white shadow-glow-sm"
                : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-1.5 transition-all duration-200 ${
                pathname.startsWith(link.href)
                  ? "bg-brand-600 text-white shadow-glow-sm"
                  : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
