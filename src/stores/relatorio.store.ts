import { create } from "zustand";
import type { FiltroEntregas } from "@/types/resultado.interface";

export type RelatorioTab = "exportacoes" | "entregas";
export type EntregaFilter = Omit<FiltroEntregas, "desafioId" | "cursor">;

interface RelatorioState {
  tab: RelatorioTab;
  filter: EntregaFilter;
  setTab: (tab: RelatorioTab) => void;
  patch: (filter: EntregaFilter) => void;
  clear: () => void;
}

export const useRelatorioStore = create<RelatorioState>((set) => ({
  tab: "exportacoes",
  filter: {},
  setTab: (tab) => set({ tab }),
  patch: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
  clear: () => set({ filter: {} }),
}));
