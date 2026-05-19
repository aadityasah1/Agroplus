"use client";

import { useState } from "react";

import { FarmerOrderCard } from "@/components/farmer/order-card";
import { EmptyState } from "@/components/shared/empty-state";
import { useAuth } from "@/context/auth-context";
import { useOrders } from "@/context/orders-context";
import { OrderStatus } from "@/lib/types";

const tabs: Array<"Pending" | "Accepted" | "Rejected"> = ["Pending", "Accepted", "Rejected"];

export default function FarmerOrdersPage() {
  const { currentFarmer } = useAuth();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Pending");

  const filteredOrders = orders.filter((order) => {
    if (order.farmerId !== currentFarmer?.id) {
      return false;
    }

    if (activeTab === "Accepted") {
      return order.status === "Accepted" || order.status === "Delivered" || order.status === "Shipped";
    }

    return order.status === (activeTab as OrderStatus);
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Orders</p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Manage customer orders</h2>
      </div>

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab ? "bg-emerald-600 text-white" : "bg-white text-slate-600 hover:bg-emerald-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          title={`No ${activeTab.toLowerCase()} orders`}
          description="As customers place and you process orders, they will appear in the correct tab automatically."
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredOrders.map((order) => (
            <FarmerOrderCard key={order.id} order={order} showActions={order.status === "Pending"} />
          ))}
        </div>
      )}
    </div>
  );
}
