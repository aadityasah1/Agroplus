"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ActionLink } from "@/components/shared/action-link";
import { banners } from "@/lib/data";

export const BannerCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      goTo((activeIndex + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [activeIndex]);

  const goTo = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    window.setTimeout(() => setIsAnimating(false), 600);
  };

  const activeBanner = banners[activeIndex];

  return (
    <section className="relative h-[420px] overflow-hidden rounded-[32px] sm:h-[480px] lg:h-[540px]">
      {/* Banner images (pre-rendered all, animate active) */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
          {/* Gradient overlay for text legibility */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${banner.accent}`}
          />
          {/* Subtle bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex h-full items-end">
        <div
          key={activeIndex}
          className="container-shell animate-banner w-full pb-10 lg:pb-14"
        >
          <div className="max-w-2xl space-y-5">
            {/* Eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm ring-1 ring-white/30">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
              {activeBanner.eyebrow}
            </span>

            {/* Title */}
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl [text-shadow:_0_2px_20px_rgba(0,0,0,0.3)]">
              {activeBanner.title}
            </h1>

            {/* Description */}
            <p className="text-base text-white/80 sm:text-lg [text-shadow:_0_1px_8px_rgba(0,0,0,0.4)]">
              {activeBanner.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <ActionLink href={activeBanner.href} className="bg-white text-brand-800 hover:bg-white/90 shadow-lg">
                {activeBanner.ctaLabel}
              </ActionLink>
              <ActionLink
                href="/shop?organic=organic"
                variant="secondary"
                className="border-white/40 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
              >
                Explore organic
              </ActionLink>
            </div>
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-8 bg-white shadow-sm"
                : "w-2.5 bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`View banner ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute right-6 top-5 z-20 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        {activeIndex + 1} / {banners.length}
      </div>
    </section>
  );
};
