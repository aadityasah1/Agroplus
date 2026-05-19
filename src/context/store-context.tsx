"use client";

import { createContext, ReactNode, useContext, useMemo, useState } from "react";

import { indiaCities } from "@/lib/data";

type StoreContextValue = {
  selectedCity: string;
  setSelectedCity: (city: (typeof indiaCities)[number]) => void;
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCity, setSelectedCity] = useState<(typeof indiaCities)[number]>("Bengaluru");
  const [globalSearch, setGlobalSearch] = useState("");

  const value = useMemo(
    () => ({
      selectedCity,
      setSelectedCity,
      globalSearch,
      setGlobalSearch
    }),
    [globalSearch, selectedCity]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }

  return context;
};
