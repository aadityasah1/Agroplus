"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";

import { useAuth } from "@/context/auth-context";
import { useProducts } from "@/context/products-context";
import { useToast } from "@/context/toast-context";
import { db } from "@/lib/firebase/client";
import { CartItem } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  addToCart: (productId: string, amount?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { currentBuyer } = useAuth();
  const { showToast } = useToast();
  const { getProductById } = useProducts();

  useEffect(() => {
    if (!currentBuyer) {
      setItems([]);
      return;
    }

    const unsubscribe = onSnapshot(doc(db, "carts", currentBuyer.id), (snapshot) => {
      if (!snapshot.exists()) {
        setItems([]);
        return;
      }

      const data = snapshot.data() as { items?: CartItem[] };
      setItems(data.items ?? []);
    });

    return unsubscribe;
  }, [currentBuyer]);

  const persistItems = useCallback(async (nextItems: CartItem[]) => {
    if (!currentBuyer) {
      return;
    }

    await setDoc(
      doc(db, "carts", currentBuyer.id),
      {
        buyerId: currentBuyer.id,
        items: nextItems,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  }, [currentBuyer]);

  const addToCart = useCallback(async (productId: string, amount = 1) => {
    const product = getProductById(productId);

    if (!product || !currentBuyer) {
      return;
    }

    const existing = items.find((item) => item.productId === productId);
    const nextQuantity = Math.min(product.stock, (existing?.quantity ?? 0) + amount);
    const nextItems = existing
      ? items.map((item) => (item.productId === productId ? { ...item, quantity: nextQuantity } : item))
      : [...items, { productId, quantity: Math.min(product.stock, amount) }];

    await persistItems(nextItems);
    showToast("Added to cart", `${product.name} is ready for checkout.`);
  }, [currentBuyer, getProductById, items, persistItems, showToast]);

  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    const product = getProductById(productId);

    if (!product) {
      return;
    }

    if (quantity <= 0) {
      await persistItems(items.filter((item) => item.productId !== productId));
      return;
    }

    const nextItems = items.map((item) =>
      item.productId === productId ? { ...item, quantity: Math.min(product.stock, quantity) } : item
    );
    await persistItems(nextItems);
  }, [getProductById, items, persistItems]);

  const removeFromCart = useCallback(async (productId: string) => {
    const product = getProductById(productId);
    await persistItems(items.filter((item) => item.productId !== productId));
    showToast("Item removed", product ? `${product.name} was removed from your cart.` : undefined);
  }, [getProductById, items, persistItems, showToast]);

  const clearCart = useCallback(async () => {
    await persistItems([]);
  }, [persistItems]);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const subtotal = items.reduce((total, item) => {
    const product = getProductById(item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      itemCount,
      subtotal
    }),
    [addToCart, clearCart, itemCount, items, removeFromCart, subtotal, updateQuantity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};
