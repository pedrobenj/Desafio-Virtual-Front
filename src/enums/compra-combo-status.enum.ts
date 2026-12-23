export const COMPRA_COMBO_STATUS = [
  "pago",
  "aguardando_pagamento",
  "cancelado",
  "reembolsado",
] as const;
export type CompraComboStatus = (typeof COMPRA_COMBO_STATUS)[number];
