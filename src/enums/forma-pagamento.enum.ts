export const FORMA_PAGAMENTO = ["pix", "cartao"] as const;
export type FormaPagamento = (typeof FORMA_PAGAMENTO)[number];
export const FORMA_PAGAMENTO_LABEL: Record<FormaPagamento, string> = {
  pix: "Pix",
  cartao: "Cartão",
};
