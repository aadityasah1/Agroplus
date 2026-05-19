"use client";

import { BannerCarousel } from "@/components/home/banner-carousel";
import { CategoryCard } from "@/components/home/category-card";
import { ActionLink } from "@/components/shared/action-link";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeader } from "@/components/shared/section-header";
import { useProducts } from "@/context/products-context";
import { categories } from "@/lib/data";

const trustPoints = [
  {
    icon: "🌾",
    title: "Direct Farmer Stories",
    description: "Know exactly where your food comes from and who grew it."
  },
  {
    icon: "🌿",
    title: "Organic & Standard Picks",
    description: "Certified organic options alongside affordable everyday produce."
  },
  {
    icon: "⚡",
    title: "90-Min City Delivery",
    description: "Responsive checkout and fast last-mile delivery built for India."
  }
];

export default function HomePage() {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);
  const freshArrivals = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="container-shell space-y-14 py-8 sm:py-10">
      {/* ── Hero Banner ── */}
      <BannerCarousel />

      {/* ── Category Grid ── */}
      <section className="space-y-6 animate-fade-up">
        <SectionHeader
          eyebrow="Shop by category"
          title="Everything you need for a fresher Indian kitchen"
          description="Curated essentials sourced from farms and producer groups across India."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Featured"
          title="Top picks shoppers are adding this week"
          description="High-quality produce, staples, and dairy recommended for speed, freshness, and value."
          actionLabel="See all products"
          href="/shop"
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── Why AgroPlus + Fresh Arrivals ── */}
      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Why AgroPlus */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 p-7 text-white shadow-glow sm:p-9">
          {/* Decorative blobs */}
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-brand-400/20 blur-3xl" />

          <div className="relative space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-brand-200">
                Why AgroPlus
              </p>
              <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                Traceable sourcing, premium quality, and city-ready delivery
              </h2>
              <p className="text-brand-100/80 text-sm leading-relaxed">
                Every product page highlights farmer details, sourcing notes, and freshness cues so
                you can shop with absolute confidence.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-1">
              {trustPoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
                >
                  <span className="text-2xl">{point.icon}</span>
                  <div>
                    <p className="font-semibold text-white">{point.title}</p>
                    <p className="mt-0.5 text-sm text-brand-200">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <ActionLink
              href="/shop"
              className="mt-2 bg-white text-brand-800 hover:bg-white/90 shadow-lg"
            >
              Start shopping
            </ActionLink>
          </div>
        </div>

        {/* Fresh Arrivals */}
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Fresh arrivals"
            title="Trending today"
            description="Popular fresh produce and pantry additions based on customer demand."
            actionLabel="Explore shop"
            href="/shop?sort=rating"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {freshArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(33,170,79,0.18),transparent_50%)]" />
        <div className="relative grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {[
            { value: "11+", label: "Fresh products" },
            { value: "8", label: "Indian cities" },
            { value: "1000+", label: "Happy buyers" },
            { value: "90 min", label: "Delivery time" }
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-3xl font-black tracking-tight text-white sm:text-4xl">{stat.value}</p>
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
