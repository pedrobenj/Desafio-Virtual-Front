import { create } from "zustand";

export type LojaTab = "pedidos" | "produtos";

interface StockFilterState {
  lojaTab: LojaTab;
  onlyLowProducts: boolean;
  onlyLowMedals: boolean;
  setLojaTab: (lojaTab: LojaTab) => void;
  setOnlyLowProducts: (onlyLowProducts: boolean) => void;
  setOnlyLowMedals: (onlyLowMedals: boolean) => void;
}

export const useStockFilterStore = create<StockFilterState>((set) => ({
  lojaTab: "pedidos",
  onlyLowProducts: false,
  onlyLowMedals: false,
  setLojaTab: (lojaTab) => set({ lojaTab }),
  setOnlyLowProducts: (onlyLowProducts) => set({ onlyLowProducts }),
  setOnlyLowMedals: (onlyLowMedals) => set({ onlyLowMedals }),
}));
