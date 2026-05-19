"use client";

import { FarmerInventoryCard } from "@/components/farmer/inventory-card";
import { useAuth } from "@/context/auth-context";
import { useProducts } from "@/context/products-context";

export default function FarmerInventoryPage() {
  const { currentFarmer } = useAuth();
  const { products } = useProducts();
  const farmerProducts = products.filter((product) => product.farmer.id === currentFarmer?.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Inventory</p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Monitor stock levels</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {farmerProducts.map((product) => (
          <FarmerInventoryCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
