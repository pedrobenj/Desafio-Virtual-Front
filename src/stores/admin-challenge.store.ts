import { create } from "zustand";

interface AdminChallengeState {
  /** Desafio escolhido, mantido ao trocar de tela. `null` usa o que está em andamento. */
  desafioId: string | null;
  select: (desafioId: string) => void;
}

export const useAdminChallengeStore = create<AdminChallengeState>((set) => ({
  desafioId: null,
  select: (desafioId) => set({ desafioId }),
}));
