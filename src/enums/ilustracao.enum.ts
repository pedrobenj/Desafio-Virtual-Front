export const ILUSTRACAO_DESAFIO = ["noite", "cores", "floresta", "raio", "serra"] as const;
export type IlustracaoDesafio = (typeof ILUSTRACAO_DESAFIO)[number];
export const ILUSTRACAO_PRODUTO = ["camisa", "garrafa", "viseira", "caixa"] as const;
export type IlustracaoProduto = (typeof ILUSTRACAO_PRODUTO)[number];
