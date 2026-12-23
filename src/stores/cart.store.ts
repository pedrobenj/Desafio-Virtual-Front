import { create } from "zustand";

interface CartState {
  /** Quantidade por produto. Fica só na memória: nada de dado pessoal no aparelho. */
  quantities: Record<string, number>;
  setQuantity: (produtoId: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  quantities: {},
  setQuantity: (produtoId, quantity) =>
    set((state) => {
      const { [produtoId]: _removed, ...rest } = state.quantities;
      return { quantities: quantity > 0 ? { ...rest, [produtoId]: quantity } : rest };
    }),
  clear: () => set({ quantities: {} }),
}));
