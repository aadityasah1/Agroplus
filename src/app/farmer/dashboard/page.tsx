"use client";

import { FarmerAnalyticsChart } from "@/components/farmer/analytics-chart";
import { FarmerInventoryCard } from "@/components/farmer/inventory-card";
import { FarmerOrderCard } from "@/components/farmer/order-card";
import { EmptyState } from "@/components/shared/empty-state";
import { useAuth } from "@/context/auth-context";
import { useOrders } from "@/context/orders-context";
import { useProducts } from "@/context/products-context";
import { formatCurrency } from "@/lib/utils";

export default function FarmerDashboardPage() {
  const { currentFarmer } = useAuth();
  const { products } = useProducts();
  const { orders } = useOrders();

  const farmerProducts = products.filter((product) => product.farmer.id === currentFarmer?.id);
  const farmerOrders = orders.filter((order) => order.farmerId === currentFarmer?.id);
  const pendingOrders = farmerOrders.filter((order) => order.status === "Pending");
  const acceptedOrders = farmerOrders.filter(
    (order) => order.status === "Accepted" || order.status === "Delivered" || order.status === "Shipped"
  );
  const lowStockProducts = farmerProducts.filter((product) => product.stock <= 10);
  const revenue = acceptedOrders.reduce((total, order) => total + order.total, 0);

  const monthlySales = [
    { label: "Jan", value: 42000 },
    { label: "Feb", value: 51000 },
    { label: "Mar", value: 47000 },
    { label: "Apr", value: 62000 },
    { label: "May", value: 58000 },
    { label: "Jun", value: 69000 }
  ];

  const stats = [
    {
      label: "Total Products",
      value: farmerProducts.length.toString(),
      emoji: "🌾",
      color: "from-brand-500/20 to-brand-600/5",
      textColor: "text-brand-700"
    },
    {
      label: "Pending Orders",
      value: pendingOrders.length.toString(),
      emoji: "📦",
      color: "from-amber-500/20 to-amber-600/5",
      textColor: "text-amber-700"
    },
    {
      label: "Total Revenue",
      value: formatCurrency(revenue),
      emoji: "💰",
      color: "from-emerald-500/20 to-emerald-600/5",
      textColor: "text-emerald-700"
    },
    {
      label: "Low Stock Alerts",
      value: lowStockProducts.length.toString(),
      emoji: "⚠️",
      color: "from-red-500/20 to-red-600/5",
      textColor: "text-red-700"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Welcome back</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            {currentFarmer?.name ?? "Farmer"} 👋
          </h1>
          <p className="text-sm text-slate-500">{currentFarmer?.farmName}</p>
        </div>
        <div className="hidden items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-700">Store Live</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className={`relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br ${item.color} p-5 shadow-card backdrop-blur-md`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500">{item.label}</p>
                <p className={`mt-2 text-2xl font-black tracking-tight ${item.textColor}`}>
                  {item.value}
                </p>
              </div>
              <span className="text-2xl">{item.emoji}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Inventory */}
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <FarmerAnalyticsChart title="Monthly Sales" points={monthlySales} prefix="₹" />
        <div className="card-surface space-y-5 p-6">
          <h3 className="text-lg font-bold text-slate-950">📋 Inventory Snapshot</h3>
          <div className="space-y-4">
            {farmerProducts.length === 0 ? (
              <p className="text-sm text-slate-400">No products listed yet.</p>
            ) : (
              farmerProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-800">{product.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        product.stock === 0
                          ? "bg-red-100 text-red-600"
                          : product.stock <= 10
                          ? "bg-amber-100 text-amber-600"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {product.stock} in stock
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        product.stock === 0
                          ? "bg-red-500"
                          : product.stock <= 10
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                      }`}
                      style={{ width: `${Math.min(100, (product.stock / 100) * 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Pending Orders */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
              Pending orders
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
              Orders awaiting action
            </h2>
          </div>
          {pendingOrders.length > 0 && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
              {pendingOrders.length} pending
            </span>
          )}
        </div>
        {pendingOrders.length === 0 ? (
          <EmptyState
            title="No pending orders"
            description="Accepted orders disappear from this dashboard queue automatically."
            actionLabel="View all orders"
            href="/farmer/orders"
          />
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {pendingOrders.map((order) => (
              <FarmerOrderCard key={order.id} order={order} showActions />
            ))}
          </div>
        )}
      </section>

      {/* Stock watch */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
            Stock watch
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            Fast inventory view
          </h2>
        </div>
        {farmerProducts.length === 0 ? (
          <EmptyState
            title="No products yet"
            description="Add your first product to start selling on AgroPlus."
            actionLabel="Add a product"
            href="/farmer/products"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {farmerProducts.slice(0, 6).map((product) => (
              <FarmerInventoryCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
