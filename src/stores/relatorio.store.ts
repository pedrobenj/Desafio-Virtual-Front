import { create } from "zustand";
import type { FiltroEntregas } from "@/types/resultado.interface";

export type RelatorioTab = "exportacoes" | "entregas";
export type EntregaFilter = Omit<FiltroEntregas, "desafioId" | "cursor">;

interface RelatorioState {
  tab: RelatorioTab;
  /** Entregas de todos os desafios em uma lista só. */
  allDesafios: boolean;
  filter: EntregaFilter;
  setTab: (tab: RelatorioTab) => void;
  setAllDesafios: (allDesafios: boolean) => void;
  patch: (filter: EntregaFilter) => void;
  clear: () => void;
}

export const useRelatorioStore = create<RelatorioState>((set) => ({
  tab: "exportacoes",
  allDesafios: false,
  filter: {},
  setTab: (tab) => set({ tab }),
  setAllDesafios: (allDesafios) => set({ allDesafios }),
  patch: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
  clear: () => set({ filter: {} }),
}));
