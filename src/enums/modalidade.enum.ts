export const MODALIDADE = ["corrida_caminhada", "bicicleta"] as const;
export type Modalidade = (typeof MODALIDADE)[number];
export const MODALIDADE_LABEL: Record<Modalidade, string> = {
  corrida_caminhada: "Corrida ou caminhada",
  bicicleta: "Bicicleta",
};
