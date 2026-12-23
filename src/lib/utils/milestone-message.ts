import type { MarcoPercentual } from "@/types/painel.interface";

export function progressMessage(percentual: number): { title: string; text: string } {
  if (percentual >= 100) return { title: "Desafio concluído!", text: "Sua medalha entra na lista de envio." };
  if (percentual >= 75) return { title: "Reta final!", text: "Falta pouco para a medalha ser sua." };
  if (percentual >= 50) return { title: "Metade conquistada!", text: "Você já passou do meio do caminho." };
  if (percentual >= 25) return { title: "Um quarto já foi!", text: "O ritmo está pegando. Continue assim." };
  return { title: "Primeiros passos", text: "Cada treino acende um pedaço da medalha." };
}

export const CELEBRATION_TITLE: Record<MarcoPercentual, string> = {
  25: "25% da meta!",
  50: "Metade conquistada!",
  75: "75%: reta final!",
  100: "Medalha conquistada!",
};
