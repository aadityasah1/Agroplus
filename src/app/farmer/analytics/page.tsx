"use client";

import { FarmerAnalyticsChart } from "@/components/farmer/analytics-chart";
import { useAuth } from "@/context/auth-context";
import { useOrders } from "@/context/orders-context";
import { useProducts } from "@/context/products-context";
import { formatCurrency } from "@/lib/utils";

export default function FarmerAnalyticsPage() {
  const { currentFarmer } = useAuth();
  const { orders } = useOrders();
  const { products } = useProducts();

  const farmerProducts = products.filter((product) => product.farmer.id === currentFarmer?.id);
  const completedOrders = orders.filter(
    (order) =>
      order.farmerId === currentFarmer?.id &&
      ["Accepted", "Delivered", "Shipped"].includes(order.status)
  );
  const revenue = completedOrders.reduce((sum, order) => sum + order.total, 0);

  const topSellingProducts = farmerProducts
    .map((product) => {
      const sold = completedOrders.reduce((sum, order) => {
        const item = order.items.find((entry) => entry.productId === product.id);
        return sum + (item?.quantity ?? 0);
      }, 0);

      return { name: product.name, sold };
    })
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Analytics</p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Performance overview</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <FarmerAnalyticsChart
          title="Weekly Orders"
          points={[
            { label: "Mon", value: 12 },
            { label: "Tue", value: 18 },
            { label: "Wed", value: 15 },
            { label: "Thu", value: 22 },
            { label: "Fri", value: 28 },
            { label: "Sat", value: 19 }
          ]}
        />
        <FarmerAnalyticsChart
          title="Monthly Revenue"
          points={[
            { label: "Jan", value: 42000 },
            { label: "Feb", value: 51000 },
            { label: "Mar", value: 47000 },
            { label: "Apr", value: 62000 },
            { label: "May", value: 58000 },
            { label: "Jun", value: 69000 }
          ]}
          prefix="Rs. "
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="card-surface space-y-5 p-6">
          <h3 className="text-xl font-semibold text-slate-950">Revenue Breakdown</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total revenue</span>
              <span className="font-semibold text-slate-950">{formatCurrency(revenue)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Completed orders</span>
              <span className="font-semibold text-slate-950">{completedOrders.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Average order value</span>
              <span className="font-semibold text-slate-950">
                {formatCurrency(completedOrders.length ? revenue / completedOrders.length : 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="card-surface space-y-5 p-6">
          <h3 className="text-xl font-semibold text-slate-950">Top Selling Products</h3>
          <div className="space-y-4">
            {topSellingProducts.map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-4">
                <span className="font-medium text-slate-900">{item.name}</span>
                <span className="text-sm font-semibold text-emerald-700">{item.sold} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
