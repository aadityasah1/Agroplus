"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/lib/types";

const categoryEmojis: Record<string, string> = {
  Fruits: "🥭",
  Vegetables: "🥦",
  Grains: "🌾",
  Dairy: "🥛",
  Spices: "🌶️"
};

const ALLOWED_HOSTS = [
  "images.unsplash.com",
  "unsplash.com",
  "firebasestorage.googleapis.com",
  "www.freepik.com",
  "img.freepik.com",
  "images.pexels.com",
  "cdn.pixabay.com",
  "res.cloudinary.com"
];

export const ProductImage = ({
  product,
  className = ""
}: {
  product: Product;
  className?: string;
}) => {
  const [hasError, setHasError] = useState(false);

  const src = product.image.src || "";
  
  // Determine if we can use Next.js Image component
  const isAllowedHost = (url: string) => {
    if (!url) return false;
    if (url.startsWith("/") || url.startsWith(".")) return true; // Local paths
    try {
      const hostname = new URL(url).hostname;
      return ALLOWED_HOSTS.some(host => hostname === host || hostname.endsWith("." + host));
    } catch {
      return false;
    }
  };

  const useNextImage = isAllowedHost(src);

  const Placeholder = () => (
    <div className="relative flex h-full min-h-48 flex-col justify-between rounded-[22px] border border-white/60 bg-white/35 p-4 backdrop-blur-sm">
      <span className="w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700">
        {product.category}
      </span>
      <div className="space-y-2">
        <div className="flex items-center justify-center py-4">
          <span className="text-6xl opacity-80 drop-shadow-sm">
            {categoryEmojis[product.category] ?? "🌿"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full bg-white/80" />
          <span className="rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-medium text-white">
            {product.image.label}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={[
        "relative overflow-hidden rounded-[28px] bg-gradient-to-br",
        product.image.accent,
        className
      ].join(" ")}
    >
      <div className={`absolute inset-4 rounded-full blur-3xl ${product.image.glow}`} />

      {src && !hasError ? (
        <div className="relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-[22px]">
          {useNextImage ? (
            <Image
              src={src}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
              priority={false}
              onError={() => setHasError(true)}
            />
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={src}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={() => setHasError(true)}
            />
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

          <div className="relative z-10 p-4">
            <span className="w-fit rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm backdrop-blur-sm">
              {product.category}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between p-4">
            <div>
              {product.organic && (
                <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                  🌿 Organic
                </span>
              )}
            </div>
            <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {product.image.label}
            </span>
          </div>
        </div>
      ) : (
        <Placeholder />
      )}
    </div>
  );
};
