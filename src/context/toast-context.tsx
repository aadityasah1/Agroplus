"use client";

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";

export type Toast = {
  id: number;
  title: string;
  description?: string;
};

type ToastContextValue = {
  showToast: (title: string, description?: string) => void;
  toasts: Toast[];
  dismissToast: (id: number) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((current) => [...current, { id, title, description }]);

      window.setTimeout(() => {
        dismissToast(id);
      }, 2800);
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({
      showToast,
      toasts,
      dismissToast
    }),
    [dismissToast, showToast, toasts]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
};
