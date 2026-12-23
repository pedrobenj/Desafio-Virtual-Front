export const ENTREGA_STATUS = ["pendente", "separada", "enviada", "entregue"] as const;
export type EntregaStatus = (typeof ENTREGA_STATUS)[number];
export const ENTREGA_STATUS_LABEL: Record<EntregaStatus, string> = {
  pendente: "Pendente",
  separada: "Separada",
  enviada: "Enviada",
  entregue: "Entregue",
};
