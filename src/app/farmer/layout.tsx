import { ReactNode } from "react";

import { FarmerSidebar } from "@/components/farmer/sidebar";
import { FarmerTopNavbar } from "@/components/farmer/top-navbar";

export default function FarmerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.12),transparent_28%),linear-gradient(180deg,#f4fbf6_0%,#f8fafc_100%)]">
      <div className="grid min-h-screen lg:grid-cols-[260px_minmax(0,1fr)]">
        <FarmerSidebar />
        <div className="flex min-h-screen flex-col">
          <FarmerTopNavbar />
          <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
