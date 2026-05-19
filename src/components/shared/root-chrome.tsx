"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { ToastViewport } from "@/components/shared/toast-viewport";
import { useAuth } from "@/context/auth-context";

export const RootChrome = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { session, isHydrated } = useAuth();
  const isFarmerArea = pathname.startsWith("/farmer");
  const isLoginPage = pathname === "/login";

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!session && !isLoginPage) {
      router.replace("/login");
      return;
    }

    if (session?.role === "farmer" && !isFarmerArea && !isLoginPage) {
      router.replace("/farmer/dashboard");
      return;
    }

    if (session?.role === "buyer" && isFarmerArea) {
      router.replace("/");
      return;
    }

    if (session && isLoginPage) {
      router.replace(session.role === "farmer" ? "/farmer/dashboard" : "/");
    }
  }, [isFarmerArea, isHydrated, isLoginPage, pathname, router, session]);

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#f5fbf4_0%,#ffffff_100%)]">
        <div className="card-surface px-6 py-5 text-sm text-slate-600">Loading AgroPlus...</div>
      </div>
    );
  }

  if (!session && !isLoginPage) {
    return null;
  }

  if (session?.role === "farmer" && !isFarmerArea && !isLoginPage) {
    return null;
  }

  if (session?.role === "buyer" && isFarmerArea) {
    return null;
  }

  if (isLoginPage) {
    return (
      <>
        <main className="min-h-screen">{children}</main>
        <ToastViewport />
      </>
    );
  }

  if (isFarmerArea) {
    return (
      <>
        <main className="min-h-screen">{children}</main>
        <ToastViewport />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-220px)]">{children}</main>
      <Footer />
      <ToastViewport />
    </>
  );
};
