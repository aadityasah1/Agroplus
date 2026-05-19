"use client";

import { usePathname } from "next/navigation";
import { BellIcon, SettingsIcon } from "@/components/shared/icons";
import { useAuth } from "@/context/auth-context";

const pathLabels: Record<string, string> = {
  "/farmer/dashboard": "Dashboard",
  "/farmer/crop-advisor": "AI Crop Advisor",
  "/farmer/orders": "Orders",
  "/farmer/products": "Products",
  "/farmer/inventory": "Inventory",
  "/farmer/analytics": "Analytics",
  "/farmer/profile": "Profile"
};

export const FarmerTopNavbar = () => {
  const { currentFarmer } = useAuth();
  const pathname = usePathname();
  const pageLabel = pathLabels[pathname] ?? "Farmer Panel";

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-6 py-4 backdrop-blur-md shadow-sm">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-700">
          AgroPlus Seller
        </p>
        <h1 className="text-xl font-bold tracking-tight text-slate-950">{pageLabel}</h1>
      </div>

      <div className="flex items-center gap-3">
        {[BellIcon, SettingsIcon].map((Icon, index) => (
          <button
            key={index}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-sm"
          >
            <Icon className="h-4.5 w-4.5" />
          </button>
        ))}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-3 py-2 shadow-sm">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-bold text-white">
            {currentFarmer?.name.charAt(0).toUpperCase() ?? "F"}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{currentFarmer?.name}</p>
            <p className="text-xs text-slate-400">{currentFarmer?.farmName}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
