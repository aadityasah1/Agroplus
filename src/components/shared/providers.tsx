"use client";

import { ReactNode } from "react";

import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { OrdersProvider } from "@/context/orders-context";
import { ProductsProvider } from "@/context/products-context";
import { StoreProvider } from "@/context/store-context";
import { ToastProvider } from "@/context/toast-context";

export const Providers = ({ children }: { children: ReactNode }) => (
  <ToastProvider>
    <AuthProvider>
      <StoreProvider>
        <ProductsProvider>
          <OrdersProvider>
            <CartProvider>{children}</CartProvider>
          </OrdersProvider>
        </ProductsProvider>
      </StoreProvider>
    </AuthProvider>
  </ToastProvider>
);
