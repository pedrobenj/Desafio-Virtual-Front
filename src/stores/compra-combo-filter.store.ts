import { create } from "zustand";
import type { FiltroComprasCombo } from "@/types/venda.interface";

interface CompraComboFilterState {
  filter: FiltroComprasCombo;
  setFilter: (filter: FiltroComprasCombo) => void;
}

export const useCompraComboFilterStore = create<CompraComboFilterState>((set) => ({
  filter: {},
  setFilter: (filter) => set({ filter }),
}));
