"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  setDoc
} from "firebase/firestore";

import { useAuth } from "@/context/auth-context";
import { useProducts } from "@/context/products-context";
import { useToast } from "@/context/toast-context";
import { db } from "@/lib/firebase/client";
import { Order } from "@/lib/types";

type CreateOrderInput = {
  items: Order["items"];
  total: number;
  addressLabel: string;
  customerName: string;
  deliveryAddress: Order["deliveryAddress"];
  paymentMode?: string;
};

type OrdersContextValue = {
  orders: Order[];
  addOrder: (input: CreateOrderInput) => Promise<Order[]>;
  acceptOrder: (orderId: string) => Promise<void>;
  rejectOrder: (orderId: string) => Promise<void>;
};

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { currentBuyer, currentFarmer, session } = useAuth();
  const { getProductById } = useProducts();
  const { showToast } = useToast();

  useEffect(() => {
    if (!session) {
      setOrders([]);
      return;
    }

    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      (snapshot) => {
        const nextOrders = snapshot.docs
          .map((entry) => entry.data() as Order)
          .filter((order) =>
            session.role === "buyer" ? order.buyerId === session.userId : order.farmerId === session.userId
          )
          .sort((left, right) => right.placedAt.localeCompare(left.placedAt));

        setOrders(nextOrders);
      },
      () => {
        showToast("Orders Unavailable", "We could not load the latest order updates right now.");
      }
    );

    return unsubscribe;
  }, [session, showToast]);

  const addOrder = useCallback(async (input: CreateOrderInput) => {
    if (!currentBuyer) {
      return [];
    }

    const grouped = new Map<string, Order["items"]>();

    input.items.forEach((item) => {
      const product = getProductById(item.productId);

      if (!product) {
        return;
      }

      const existing = grouped.get(product.farmer.id) ?? [];
      grouped.set(product.farmer.id, [...existing, item]);
    });

    const createdOrders = await Promise.all(
      Array.from(grouped.entries()).map(async ([farmerId, items]) => {
        const total = items.reduce((sum, item) => {
          const product = getProductById(item.productId);
          return sum + (product?.price ?? 0) * item.quantity;
        }, 0);
        const orderRef = doc(collection(db, "orders"));
        const order: Order = {
          id: orderRef.id,
          buyerId: currentBuyer.id,
          farmerId,
          placedAt: new Date().toISOString(),
          status: "Pending",
          items,
          total,
          addressLabel: input.addressLabel,
          customerName: input.customerName,
          deliveryAddress: input.deliveryAddress,
          paymentMode: input.paymentMode
        };

        await setDoc(orderRef, order);
        return order;
      })
    );

    return createdOrders;
  }, [currentBuyer, getProductById]);

  const acceptOrder = useCallback(async (orderId: string) => {
    if (!currentFarmer) {
      return;
    }

    const orderRef = doc(db, "orders", orderId);

    await runTransaction(db, async (transaction) => {
      const orderSnapshot = await transaction.get(orderRef);

      if (!orderSnapshot.exists()) {
        return;
      }

      const order = orderSnapshot.data() as Order;

      if (order.farmerId !== currentFarmer.id || order.status !== "Pending") {
        return;
      }

      // 1. First gather all reads
      const productSnapshots = await Promise.all(
        order.items.map((item) => transaction.get(doc(db, "products", item.productId)))
      );

      // 2. Then perform all writes
      order.items.forEach((item, index) => {
        const productSnapshot = productSnapshots[index];
        if (!productSnapshot.exists()) return;

        const product = productSnapshot.data() as { stock: number };
        const productRef = doc(db, "products", item.productId);

        transaction.update(productRef, {
          stock: Math.max(0, product.stock - item.quantity),
          updatedAt: new Date().toISOString()
        });
      });

      transaction.update(orderRef, { status: "Accepted" });
    });

    showToast("Order Accepted", "The order has been accepted and stock has been updated.");
  }, [currentFarmer, showToast]);

  const rejectOrder = useCallback(async (orderId: string) => {
    if (!currentFarmer) {
      return;
    }

    await runTransaction(db, async (transaction) => {
      const orderRef = doc(db, "orders", orderId);
      const orderSnapshot = await transaction.get(orderRef);

      if (!orderSnapshot.exists()) {
        return;
      }

      const order = orderSnapshot.data() as Order;

      if (order.farmerId !== currentFarmer.id || order.status !== "Pending") {
        return;
      }

      transaction.update(orderRef, { status: "Rejected" });
    });

    showToast("Order Rejected", "The order has been marked as rejected.");
  }, [currentFarmer, showToast]);

  const value = useMemo(
    () => ({
      orders,
      addOrder,
      acceptOrder,
      rejectOrder
    }),
    [acceptOrder, addOrder, orders, rejectOrder]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
};

export const useOrders = () => {
  const context = useContext(OrdersContext);

  if (!context) {
    throw new Error("useOrders must be used within OrdersProvider");
  }

  return context;
};
