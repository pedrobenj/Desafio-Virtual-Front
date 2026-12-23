import { create } from "zustand";
import type { FiltroInscricoes } from "@/types/admin-inscricao.interface";

export type InscricaoFilter = Pick<FiltroInscricoes, "status" | "desafioId" | "metaMetros" | "de" | "ate" | "semPagarDias">;

interface InscricaoFilterState {
  busca: string;
  filter: InscricaoFilter;
  setBusca: (busca: string) => void;
  patch: (filter: InscricaoFilter) => void;
  clear: () => void;
}

/** Filtros ficam na memória, nunca na URL: a busca pode ter nome e telefone. */
export const useInscricaoFilterStore = create<InscricaoFilterState>((set) => ({
  busca: "",
  filter: {},
  setBusca: (busca) => set({ busca }),
  patch: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
  clear: () => set({ filter: {}, busca: "" }),
}));
