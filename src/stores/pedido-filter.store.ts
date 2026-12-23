import { create } from "zustand";
import type { FiltroPedidos } from "@/types/loja.interface";

export type PedidoFilter = Omit<FiltroPedidos, "cursor">;

interface PedidoFilterState {
  filter: PedidoFilter;
  patch: (filter: PedidoFilter) => void;
  clear: () => void;
}

export const usePedidoFilterStore = create<PedidoFilterState>((set) => ({
  filter: {},
  patch: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
  // A etapa tem botões próprios na tela: limpar os filtros não mexe nela.
  clear: () => set((state) => ({ filter: { status: state.filter.status } })),
}));
