export const INSCRICAO_STATUS = [
  "pago",
  "aguardando_pagamento",
  "cortesia",
  "cancelado",
  "reembolsado",
] as const;
export type InscricaoStatus = (typeof INSCRICAO_STATUS)[number];
export const INSCRICAO_STATUS_LABEL: Record<InscricaoStatus, string> = {
  pago: "Pago",
  aguardando_pagamento: "Aguardando pagamento",
  cortesia: "Cortesia",
  cancelado: "Cancelado",
  reembolsado: "Reembolsado",
};
