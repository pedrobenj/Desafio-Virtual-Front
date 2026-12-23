export const ORIGEM_RECEITA = ["inscricoes", "combos", "loja"] as const;
export type OrigemReceita = (typeof ORIGEM_RECEITA)[number];
export const ORIGEM_RECEITA_LABEL: Record<OrigemReceita, string> = {
  inscricoes: "Inscrições",
  combos: "Combos",
  loja: "Loja",
};
