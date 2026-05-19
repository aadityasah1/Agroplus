"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/auth-context";

// Premium High-Fidelity SVG Icon Components
const Icons = {
  Dashboard: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  CropAdvisor: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22V12M12 12c0-4.4 3.6-8 8-8M12 12C12 7.6 8.4 4 4 4M20 4c0 3.3-2.7 6-6 6M4 4c0 3.3 2.7 6 6 6" />
      <path d="M19 14.5l1.2 2.5 2.5 1.2-2.5 1.2-1.2 2.5-1.2-2.5-2.5-1.2 2.5-1.2z" />
    </svg>
  ),
  Orders: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  Products: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  Inventory: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <rect x="3" y="6" width="18" height="15" rx="2" />
      <path d="M8 11h8M8 15h5" />
    </svg>
  ),
  Analytics: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 3v18h18M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
    </svg>
  ),
  Profile: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  SignOut: (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  )
};

const farmerLinks = [
  { label: "Dashboard", href: "/farmer/dashboard", icon: "Dashboard" },
  { label: "Crop Advisor", href: "/farmer/crop-advisor", icon: "CropAdvisor" },
  { label: "Orders", href: "/farmer/orders", icon: "Orders" },
  { label: "Products", href: "/farmer/products", icon: "Products" },
  { label: "Inventory", href: "/farmer/inventory", icon: "Inventory" },
  { label: "Analytics", href: "/farmer/analytics", icon: "Analytics" },
  { label: "Profile", href: "/farmer/profile", icon: "Profile" }
] as const;

export const FarmerSidebar = () => {
  const pathname = usePathname();
  const { currentFarmer, logout } = useAuth();

  return (
    <aside className="flex h-full flex-col gap-6 border-r border-emerald-900/50 bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 px-4 py-6 text-emerald-50">
      {/* Logo */}
      <div className="flex items-center gap-3 px-1">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-sm font-black text-white shadow-glow-sm">
          A+
        </div>
        <div>
          <p className="font-bold text-white">AgroPlus</p>
          <p className="text-xs text-emerald-400">Farmer Portal</p>
        </div>
      </div>

      {/* Farmer profile card */}
      {currentFarmer && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-700/60 text-lg font-bold text-white">
              {currentFarmer.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{currentFarmer.name}</p>
              <p className="truncate text-xs text-emerald-400">{currentFarmer.farmName}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {farmerLinks.map((link) => {
          const IconComponent = Icons[link.icon];
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-white text-emerald-900 shadow-lg"
                  : "text-emerald-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <IconComponent className={`h-5 w-5 ${isActive ? "text-emerald-800" : "text-emerald-400"}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout + Footer */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => void logout()}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:bg-red-900/20 hover:text-red-300"
        >
          <Icons.SignOut className="h-5 w-5 text-red-400" />
          Sign out
        </button>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-semibold text-white">AgroPlus Seller Pro</p>
          <p className="mt-1 text-xs leading-relaxed text-emerald-300">
            Manage products, orders, inventory, and performance from one place.
          </p>
        </div>
      </div>
    </aside>
  );
};
