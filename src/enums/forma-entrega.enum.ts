export const FORMA_ENTREGA = ["correios", "retirada"] as const;
export type FormaEntrega = (typeof FORMA_ENTREGA)[number];
export const FORMA_ENTREGA_LABEL: Record<FormaEntrega, string> = {
  correios: "Envio pelos Correios",
  retirada: "Retirada em mãos",
};
